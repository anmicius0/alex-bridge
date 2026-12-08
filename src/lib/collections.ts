import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import matter from 'gray-matter';
import { collectionSchemas, type CardCollection, type CollectionEntry } from '@lib/schemas';
import { getEntryDate, type CardEntry } from '@lib/content';
import { ErrorHandler } from '@lib/error-handler';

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
  const files: string[] = [];
  async function walk(directory: string): Promise<void> {
    let entries;
    try { entries = await readdir(directory, { withFileTypes: true }); } catch { return; }
    for (const entry of entries) {
      const full = path.join(directory, entry.name);
      if (entry.isDirectory()) await walk(full);
      else if (entry.isFile() && entry.name.endsWith('.md')) files.push(full);
    }
  }
  await walk(root);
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
  const startOfToday = startOfDay(now);

  const upcoming: CollectionEntry<'holiday'>[] = [];
  const past: CollectionEntry<'holiday'>[] = [];
  for (const holiday of allHolidays) {
    if (startOfDay(holiday.data.time) >= startOfToday) {
      upcoming.push(holiday);
    } else {
      past.push(holiday);
    }
  }
  past.reverse();

  return { upcoming, past };
}
