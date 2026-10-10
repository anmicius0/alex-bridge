import type { CollectionEntry } from 'astro:content';
import { getEntryDate, type CardEntry } from '@lib/content';
import { ErrorHandler } from '@lib/error-handler';

export type QueryCollection = 'blog' | 'holiday' | 'quiz' | 'file';

/**
 * Seam behind the query module: astro:content in prod, in-memory in tests.
 * Two adapters justify the seam.
 */
export type CollectionFetcher = <C extends QueryCollection>(
  collection: C
) => Promise<CollectionEntry<C>[]>;

async function defaultFetch<C extends QueryCollection>(
  collection: C
): Promise<CollectionEntry<C>[]> {
  const { getCollection } = await import('astro:content');
  return getCollection(collection) as Promise<CollectionEntry<C>[]>;
}

export interface QueryOptions {
  fetch?: CollectionFetcher;
  /** Defaults to `import.meta.env.DEV`: previews show everything, prod hides future quizzes. */
  includeFuture?: boolean;
  now?: Date;
  today?: Date;
}

/** Kept as aliases: one option shape serves every query behind the interface. */
export type QuizQueryOptions = QueryOptions;
export type HolidayQueryOptions = QueryOptions;

export interface HolidayGroups {
  upcoming: CollectionEntry<'holiday'>[];
  past: CollectionEntry<'holiday'>[];
}

async function fetchEntries<C extends QueryCollection>(
  collection: C,
  context: string,
  fetch?: CollectionFetcher
): Promise<CollectionEntry<C>[]> {
  const result = await ErrorHandler.safeExecute(
    function () {
      return (fetch ?? defaultFetch)(collection);
    },
    { context }
  );

  return result.success && result.data ? result.data : [];
}

/** Copies before sorting: never mutates the cached collection array. */
function byDateDesc<T extends CardEntry>(entries: readonly T[]): T[] {
  return entries.toSorted(
    (a, b) =>
      (getEntryDate(b)?.valueOf() ?? 0) - (getEntryDate(a)?.valueOf() ?? 0)
  );
}

function byDateAsc<T extends CardEntry>(entries: readonly T[]): T[] {
  return entries.toSorted(
    (a, b) =>
      (getEntryDate(a)?.valueOf() ?? 0) - (getEntryDate(b)?.valueOf() ?? 0)
  );
}

function startOfDay(date: Date): Date {
  const day = new Date(date);
  day.setHours(0, 0, 0, 0);
  return day;
}

export function getAllBlogPosts(
  options: QueryOptions = {}
): Promise<CollectionEntry<'blog'>[]> {
  return fetchEntries('blog', 'blog/getAll', options.fetch);
}

export async function getSortedBlogPosts(
  options: QueryOptions = {}
): Promise<CollectionEntry<'blog'>[]> {
  return byDateDesc(await getAllBlogPosts(options));
}

export async function getAllQuizzes(
  options: QuizQueryOptions = {}
): Promise<CollectionEntry<'quiz'>[]> {
  const {
    fetch,
    now = new Date(),
    includeFuture = import.meta.env.DEV,
  } = options;
  const quizzes = await fetchEntries('quiz', 'quiz/getAll', fetch);

  if (includeFuture) return quizzes;
  return quizzes.filter(function (quiz) {
    const date = getEntryDate(quiz);
    return !date || date <= now;
  });
}

export async function getSortedQuizzes(
  options: QuizQueryOptions = {}
): Promise<CollectionEntry<'quiz'>[]> {
  return byDateDesc(await getAllQuizzes(options));
}

export async function getSortedFiles(
  options: QueryOptions = {}
): Promise<CollectionEntry<'file'>[]> {
  return byDateDesc(
    await fetchEntries('file', 'file/getSorted', options.fetch)
  );
}

export async function getAllHolidays(
  options: QueryOptions = {}
): Promise<CollectionEntry<'holiday'>[]> {
  return byDateAsc(
    await fetchEntries('holiday', 'holiday/getAll', options.fetch)
  );
}

export async function getHolidayGroups(
  options: HolidayQueryOptions = {}
): Promise<HolidayGroups> {
  const { today = new Date(), ...rest } = options;
  const allHolidays = await getAllHolidays(rest);
  const startOfToday = startOfDay(today);

  const upcoming: CollectionEntry<'holiday'>[] = [];
  const past: CollectionEntry<'holiday'>[] = [];
  for (const holiday of allHolidays) {
    const date = getEntryDate(holiday);
    if (date && startOfDay(date) >= startOfToday) {
      upcoming.push(holiday);
    } else {
      past.push(holiday);
    }
  }
  past.reverse();

  return { upcoming, past };
}

/**
 * Deep query module: one interface fetches the three routed collections.
 * Each fetch already collapses to empty behind the seam, so callers
 * never re-implement Promise.allSettled + logging.
 */
export async function getSiteCollections(options: QueryOptions = {}): Promise<{
  blog: CollectionEntry<'blog'>[];
  holidays: CollectionEntry<'holiday'>[];
  quizzes: CollectionEntry<'quiz'>[];
}> {
  const [blog, holidays, quizzes] = await Promise.all([
    getAllBlogPosts(options),
    getAllHolidays(options),
    getSortedQuizzes(options),
  ]);
  return { blog, holidays, quizzes };
}
