import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  getAllBlogPosts,
  getAllHolidays,
  getAllQuizzes,
  getHolidayGroups,
  getSortedBlogPosts,
  getSortedFiles,
  getSortedQuizzes,
} from '../src/lib/collections.ts';

function entry(collection, id, data, body = '') {
  return { id, collection, data, body };
}

/** In-memory adapter behind the query module's seam. */
function memoryFetch(store) {
  return async (collection) => {
    if (!(collection in store))
      throw new Error(`no such collection: ${collection}`);
    return store[collection];
  };
}

const B = (id, iso) => entry('blog', id, { title: id, time: new Date(iso) });

test('fetch errors propagate with context instead of collapsing to []', async () => {
  const fetch = async () => {
    throw new Error('boom');
  };
  await assert.rejects(() => getAllBlogPosts({ fetch }), /boom/);
  await assert.rejects(() => getSortedBlogPosts({ fetch }), /boom/);
  await assert.rejects(
    () => getAllQuizzes({ fetch, includeFuture: true }),
    /boom/
  );
  await assert.rejects(() => getSortedFiles({ fetch }), /boom/);
  await assert.rejects(() => getAllHolidays({ fetch }), /boom/);
  await assert.rejects(() => getHolidayGroups({ fetch }), /boom/);
});

test('propagated errors carry the query context', async () => {
  const fetch = async () => {
    throw new Error('boom');
  };
  await assert.rejects(
    () => getAllBlogPosts({ fetch }),
    (error) => {
      assert.equal(error.context, 'blog/getAll');
      return true;
    }
  );
});

test('blog sorts newest-first without mutating the fetched array', async () => {
  const rows = [
    B('old', '2025-01-01'),
    B('new', '2026-01-01'),
    B('mid', '2025-06-01'),
  ];
  const before = [...rows];
  const sorted = await getSortedBlogPosts({
    fetch: memoryFetch({ blog: rows }),
  });
  assert.deepEqual(
    sorted.map((p) => p.id),
    ['new', 'mid', 'old']
  );
  assert.deepEqual(rows, before);
});

test('quiz hides future entries in prod, keeps dateless ones', async () => {
  const now = new Date('2026-05-01T12:00:00Z');
  const store = {
    quiz: [
      entry('quiz', 'past', { title: 'past', date: new Date('2026-04-01') }),
      entry('quiz', 'future', {
        title: 'future',
        date: new Date('2026-06-01'),
      }),
      entry('quiz', 'dateless', { title: 'dateless', date: undefined }),
    ],
  };
  const prod = await getSortedQuizzes({ fetch: memoryFetch(store), now });
  assert.deepEqual(
    prod.map((q) => q.id),
    ['past', 'dateless']
  );
  const preview = await getAllQuizzes({
    fetch: memoryFetch(store),
    now,
    includeFuture: true,
  });
  assert.equal(preview.length, 3);
});

test('holiday groups split on injected now; past reverses to newest-first', async () => {
  const store = {
    holiday: [
      entry('holiday', 'a', {
        title: 'a',
        time: new Date('2026-01-10T15:00:00'),
      }),
      entry('holiday', 'b', {
        title: 'b',
        time: new Date('2026-01-12T09:00:00'),
      }),
      entry('holiday', 'c', {
        title: 'c',
        time: new Date('2026-01-08T20:00:00'),
      }),
    ],
  };
  const fetch = memoryFetch(store);
  const now = new Date('2026-01-12T18:00:00');
  const { upcoming, past } = await getHolidayGroups({ fetch, now });
  assert.deepEqual(
    upcoming.map((h) => h.id),
    ['b']
  );
  assert.deepEqual(
    past.map((h) => h.id),
    ['a', 'c']
  );
  const all = await getAllHolidays({ fetch });
  assert.deepEqual(
    all.map((h) => h.id),
    ['c', 'a', 'b']
  );
});

test('file sorts newest-first through the shared date seam', async () => {
  const store = {
    file: [
      entry('file', 'old', { title: 'old', date: new Date('2024-01-01') }),
      entry('file', 'new', { title: 'new', date: new Date('2026-01-01') }),
    ],
  };
  const sorted = await getSortedFiles({ fetch: memoryFetch(store) });
  assert.deepEqual(
    sorted.map((f) => f.id),
    ['new', 'old']
  );
});

// --- routing policy ---
import { findEntry, getRoutableEntries, getRoutableQuizzes } from '../src/lib/collections.ts';

const routingStore = {
  blog: [B('post', '2026-01-01')],
  holiday: [entry('holiday', 'trip', { title: 'trip', time: new Date('2027-05-01') })],
  quiz: [
    entry('quiz', 'past', { title: 'past', date: new Date('2026-01-01'), choices: [] }),
    entry('quiz', 'future', { title: 'future', date: new Date('2099-01-01'), choices: [] }),
  ],
};
const routingNow = new Date('2026-06-01T12:00:00Z');

test('getRoutableEntries hides future quizzes only', async () => {
  const entries = await getRoutableEntries({ fetch: memoryFetch(routingStore), now: routingNow });
  assert.deepEqual(
    entries.map((e) => `${e.collection}/${e.id}`).toSorted(),
    ['blog/post', 'holiday/trip', 'quiz/past']
  );
});

test('findEntry resolves routable entries and rejects hidden ones', async () => {
  const options = { fetch: memoryFetch(routingStore), now: routingNow };
  assert.equal((await findEntry('quiz', 'past', options))?.id, 'past');
  assert.equal(await findEntry('quiz', 'future', options), undefined);
  assert.equal(await findEntry('blog', 'trip', options), undefined);
  assert.equal(await findEntry('nope', 'post', options), undefined);
});

test('getRoutableQuizzes excludes future quizzes from the next-quiz chain', async () => {
  const quizzes = await getRoutableQuizzes({ fetch: memoryFetch(routingStore), now: routingNow });
  assert.deepEqual(quizzes.map((q) => q.id), ['past']);
});
