import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import matter from 'gray-matter';
import { collectionSchemas, type CardCollection, type CollectionEntry } from '@lib/schemas';
import { getEntryDate, type CardEntry } from '@lib/content';
import { ErrorHandler } from '@lib/error-handler';
import { getBerlinToday } from '@features/calendar/calendar';

export type QueryCollection = CardCollection;

/**
 * Seam behind the query module: filesystem Markdown in prod, in-memory in tests.
 * Two adapters justify the seam.
 */
export type CollectionFetcher = <C extends QueryCollection>(
  collection: C
) => Promise<CollectionEntry<C>[]>;

async function defaultFetch<C extends QueryCollection>(
  collection: C
): Promise<CollectionEntry<C>[]> {
  const root = path.join(process.cwd(), 'src/content', collection);
  // Sibling directories are read concurrently; Promise.all keeps the
  // original depth-first file order.
  async function walk(directory: string): Promise<string[]> {
    let entries;
    try { entries = await readdir(directory, { withFileTypes: true }); } catch { return []; }
    const nested = await Promise.all(entries.map(async (entry) => {
      const full = path.join(directory, entry.name);
      if (entry.isDirectory()) return walk(full);
      return entry.isFile() && entry.name.endsWith('.md') ? [full] : [];
    }));
    return nested.flat();
  }
  const files = await walk(root);
  return Promise.all(files.map(async (file) => {
    const parsed = matter(await readFile(file, 'utf8'));
    const id = path.relative(root, file).replace(/\\/g, '/').replace(/\.md$/, '');
    return { id, collection, data: collectionSchemas[collection].parse(parsed.data), body: parsed.content.trim() } as CollectionEntry<C>;
  }));
}

export interface QueryOptions {
  fetch?: CollectionFetcher;
  /** Reference instant for quiz filtering and holiday grouping. */
  now?: Date;
  /** Defaults to development mode: previews show everything, prod hides future quizzes. */
  includeFuture?: boolean;
}

export interface HolidayGroups {
  upcoming: CollectionEntry<'holiday'>[];
  past: CollectionEntry<'holiday'>[];
}

/**
 * Deep query module: fetch, filter and sort live behind one interface.
 * Failures propagate with context attached — callers decide between
 * logging, fallback UI, or failing the build. The module never logs
 * and never swallows to empty on its own.
 */
async function fetchEntries<C extends QueryCollection>(
  collection: C,
  context: string,
  fetch?: CollectionFetcher
): Promise<CollectionEntry<C>[]> {
  try {
    return await (fetch ?? defaultFetch)(collection);
  } catch (error) {
    throw ErrorHandler.normalizeError(error, context);
  }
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

/** Europe/Berlin calendar day of an instant, as a comparable ISO date. */
function berlinDay(date: Date): string {
  return getBerlinToday(date);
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
  options: QueryOptions = {}
): Promise<CollectionEntry<'quiz'>[]> {
  const {
    fetch,
    now = new Date(),
    includeFuture = process.env.NODE_ENV === 'development',
  } = options;
  const quizzes = await fetchEntries('quiz', 'quiz/getAll', fetch);

  if (includeFuture) return quizzes;
  return quizzes.filter(function (quiz) {
    return !quiz.data.date || quiz.data.date <= now;
  });
}

export async function getSortedQuizzes(
  options: QueryOptions = {}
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
  options: QueryOptions = {}
): Promise<HolidayGroups> {
  const { fetch, now = new Date() } = options;
  const allHolidays = await getAllHolidays({ fetch });
  const today = berlinDay(now);

  const upcoming: CollectionEntry<'holiday'>[] = [];
  const past: CollectionEntry<'holiday'>[] = [];
  for (const holiday of allHolidays) {
    if (berlinDay(holiday.data.time) >= today) {
      upcoming.push(holiday);
    } else {
      past.push(holiday);
    }
  }
  past.reverse();

  return { upcoming, past };
}

export type RoutableCollection = 'blog' | 'holiday' | 'quiz';
export type RoutableEntry =
  | CollectionEntry<'blog'>
  | CollectionEntry<'holiday'>
  | CollectionEntry<'quiz'>;

/**
 * Routing policy: every blog post and holiday is routable; quizzes only once
 * their date has passed (future-dated quizzes are hidden everywhere: static
 * params, detail page, next-quiz links, sitemap, OG image).
 * Unlike the list queries this is NOT relaxed in development, so routes
 * behave the same in every environment.
 */
export async function getRoutableEntries(
  options: Pick<QueryOptions, 'fetch' | 'now'> = {}
): Promise<RoutableEntry[]> {
  const { fetch, now } = options;
  const [blog, holidays, quizzes] = await Promise.all([
    getAllBlogPosts({ fetch }),
    getAllHolidays({ fetch }),
    getAllQuizzes({ fetch, now, includeFuture: false }),
  ]);
  return [...blog, ...holidays, ...quizzes];
}

export async function findEntry(
  collection: string,
  slug: string,
  options: Pick<QueryOptions, 'fetch' | 'now'> = {}
): Promise<RoutableEntry | undefined> {
  return (await getRoutableEntries(options)).find(
    (entry) => entry.collection === collection && entry.id === slug
  );
}

/** Routable quizzes, newest first (the quiz index and next-quiz chain). */
export async function getRoutableQuizzes(
  options: Pick<QueryOptions, 'fetch' | 'now'> = {}
): Promise<CollectionEntry<'quiz'>[]> {
  const entries = await getRoutableEntries(options);
  return byDateDesc(
    entries.filter(
      (entry): entry is CollectionEntry<'quiz'> => entry.collection === 'quiz'
    )
  );
}
