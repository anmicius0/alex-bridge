import assert from 'node:assert/strict';
import { test } from 'node:test';
import { resolveQuizAnswer } from '../src/features/quiz/answer.ts';
import { createSupabaseQuizAnswers } from '../src/lib/quiz-progress.server.ts';

const quizzes = [
  {
    id: 'quiz-1',
    data: {
      choices: [
        { isCorrect: false },
        { isCorrect: true },
        { isCorrect: false },
      ],
    },
  },
  { id: 'quiz-empty', data: { choices: [] } },
];

test('correctness comes from the content, not the client', () => {
  assert.deepEqual(resolveQuizAnswer(quizzes, 'quiz-1', 1), {
    quizId: 'quiz-1',
    isCorrect: true,
  });
  assert.deepEqual(resolveQuizAnswer(quizzes, 'quiz-1', 0), {
    quizId: 'quiz-1',
    isCorrect: false,
  });
});

test('rejects unknown, unpublished or malformed quiz ids', () => {
  for (const id of [
    'quiz-404',
    '',
    'x'.repeat(201),
    '../quiz-1',
    'quiz-1; drop table',
    'quiz 1',
    'quiz-1\n',
    null,
    undefined,
    42,
    { id: 'quiz-1' },
    ['quiz-1'],
  ]) {
    assert.equal(resolveQuizAnswer(quizzes, id, 1), null, String(id));
  }
});

test('rejects out-of-range or non-integer choices', () => {
  for (const index of [
    -1,
    3,
    1.5,
    NaN,
    Infinity,
    -0.5,
    '1',
    null,
    undefined,
    true,
    [1],
    Number.MAX_SAFE_INTEGER,
  ]) {
    assert.equal(
      resolveQuizAnswer(quizzes, 'quiz-1', index),
      null,
      String(index)
    );
  }
});

test('a quiz without choices stores nothing', () => {
  assert.equal(resolveQuizAnswer(quizzes, 'quiz-empty', 0), null);
});

test('no quizzes loaded stores nothing', () => {
  assert.equal(resolveQuizAnswer([], 'quiz-1', 1), null);
});

test('prototype keys are not treated as choices', () => {
  assert.equal(resolveQuizAnswer(quizzes, 'quiz-1', 'length'), null);
  assert.equal(resolveQuizAnswer(quizzes, '__proto__', 0), null);
  assert.equal(resolveQuizAnswer(quizzes, 'constructor', 0), null);
});

/** Minimal stand-in for the Supabase query builder. */
function fakeSupabase({
  insertError = null,
  selectResult = { data: [], error: null },
} = {}) {
  const calls = [];
  return {
    calls,
    from(table) {
      return {
        insert(row) {
          calls.push({ table, op: 'insert', row });
          return Promise.resolve({ error: insertError });
        },
        select(columns) {
          calls.push({ table, op: 'select', columns });
          return { eq: () => Promise.resolve(selectResult) };
        },
      };
    },
  };
}

test('record sends only quiz_id and is_correct (user_id and time are DB defaults)', async () => {
  const db = fakeSupabase();
  await createSupabaseQuizAnswers(db).record('quiz-1', true);
  assert.deepEqual(db.calls, [
    {
      table: 'quiz_answers',
      op: 'insert',
      row: { quiz_id: 'quiz-1', is_correct: true },
    },
  ]);
});

test('a repeated answer (unique violation) is not an error: first answer counts', async () => {
  const db = fakeSupabase({
    insertError: { code: '23505', message: 'duplicate key' },
  });
  await assert.doesNotReject(
    createSupabaseQuizAnswers(db).record('quiz-1', false)
  );
});

test('other storage errors are surfaced to the caller', async () => {
  for (const code of ['42501', '23503', 'PGRST301', undefined]) {
    const db = fakeSupabase({ insertError: { code, message: 'boom' } });
    await assert.rejects(
      createSupabaseQuizAnswers(db).record('quiz-1', true),
      (e) => e.code === code
    );
  }
});

test('listing tolerates null data and surfaces errors', async () => {
  const ok = fakeSupabase({ selectResult: { data: null, error: null } });
  assert.deepEqual(await createSupabaseQuizAnswers(ok).listForUser('u1'), []);
  const bad = fakeSupabase({
    selectResult: { data: null, error: { code: 'PGRST301' } },
  });
  await assert.rejects(createSupabaseQuizAnswers(bad).listForUser('u1'));
});

test('concurrent double submit: one insert wins, the other is swallowed', async () => {
  let inserted = false;
  const db = {
    from: () => ({
      insert: async () => {
        await new Promise((resolve) => setTimeout(resolve, 1));
        if (inserted) return { error: { code: '23505' } };
        inserted = true;
        return { error: null };
      },
    }),
  };
  const store = createSupabaseQuizAnswers(db);
  await assert.doesNotReject(
    Promise.all([store.record('quiz-1', true), store.record('quiz-1', true)])
  );
});
