import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  getAllBlogPosts,
  getAllHolidays,
  getAllQuizzes,
  getHolidayGroups,
  getSiteCollections,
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

test('fetch errors collapse to [] through one interface', async () => {
  const fetch = async () => {
    throw new Error('boom');
  };
  assert.deepEqual(await getAllBlogPosts({ fetch }), []);
  assert.deepEqual(await getSortedBlogPosts({ fetch }), []);
  assert.deepEqual(await getAllQuizzes({ fetch, includeFuture: true }), []);
  assert.deepEqual(await getSortedFiles({ fetch }), []);
  assert.deepEqual(await getAllHolidays({ fetch }), []);
  assert.deepEqual(await getHolidayGroups({ fetch }), {
    upcoming: [],
    past: [],
  });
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

test('holiday groups split on injected today; past reverses to newest-first', async () => {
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
  const today = new Date('2026-01-12T18:00:00');
  const { upcoming, past } = await getHolidayGroups({ fetch, today });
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

test('getSiteCollections fetches all three routed collections through one interface', async () => {
  const store = {
    blog: [entry('blog', 'b1', { title: 'b1', time: new Date('2026-01-01') })],
    holiday: [
      entry('holiday', 'h1', { title: 'h1', time: new Date('2026-02-01') }),
    ],
    quiz: [entry('quiz', 'q1', { title: 'q1', date: new Date('2026-03-01') })],
  };
  const result = await getSiteCollections({ fetch: memoryFetch(store) });
  assert.deepEqual(
    result.blog.map((e) => e.id),
    ['b1']
  );
  assert.deepEqual(
    result.holidays.map((e) => e.id),
    ['h1']
  );
  assert.deepEqual(
    result.quizzes.map((e) => e.id),
    ['q1']
  );
});

test('getSiteCollections collapses to empty on fetch error', async () => {
  const fetch = async () => {
    throw new Error('boom');
  };
  const result = await getSiteCollections({ fetch });
  assert.deepEqual(result.blog, []);
  assert.deepEqual(result.holidays, []);
  assert.deepEqual(result.quizzes, []);
});

test('quiz filter uses getEntryDate seam, not raw quiz.data.date', async () => {
  const now = new Date('2026-05-01T12:00:00Z');
  const store = {
    quiz: [
      entry('quiz', 'past', { title: 'past', date: new Date('2026-04-01') }),
      entry('quiz', 'future', {
        title: 'future',
        date: new Date('2026-06-01'),
      }),
      entry('quiz', 'dateless', { title: 'dateless' }),
    ],
  };
  const prod = await getSortedQuizzes({ fetch: memoryFetch(store), now });
  assert.deepEqual(
    prod.map((q) => q.id),
    ['past', 'dateless']
  );
});
