/** Images and excerpts are derived from the Markdown body to keep content metadata small. */
import type { CollectionEntry } from 'astro:content';

export type CardCollection = 'blog' | 'holiday' | 'quiz' | 'file';
export type CardEntry = CollectionEntry<CardCollection>;

export interface CardAttachment {
  name: string;
  href: string;
}

export interface CardItem {
  href?: string;
  title: string;
  excerpt?: string;
  date?: Date;
  image?: string;
  images: string[];
  attachments?: CardAttachment[];
}

/** Module-level patterns: hoisted so they are not recompiled per call. */
const BODY_IMAGE_PATTERN =
  /!\[[^\]]*\]\(\s*(?:<([^>]+)>|([^\s)]+))(?:\s+["'][^"']*["'])?\s*\)/g;
const EXCERPT_IMAGE_PATTERN =
  /!\[[^\]]*\]\(\s*(?:<[^>]+>|[^\s)]+)(?:\s+["'][^"']*["'])?\s*\)/g;
const EXCERPT_HTML_PATTERN = /<[^>]*>/g;
const EXCERPT_MARKUP_PATTERN = /[`*_>#|]/g;
const EXCERPT_LINK_PATTERN = /\[([^\]]+)\]\([^)]+\)/g;
const EXCERPT_WHITESPACE_PATTERN = /\s+/g;

export function getBodyImages(body?: string): string[] {
  // BODY_IMAGE_PATTERN is global for matchAll, which clones the regex per
  // call per spec — never use it with .test/.exec here (lastIndex hazard).
  return [...(body ?? '').matchAll(BODY_IMAGE_PATTERN)]
    .map((match) => (match[1] ?? match[2] ?? '').trim())
    .filter(Boolean);
}

export function getBodyExcerpt(
  body?: string,
  maxLength = 180
): string | undefined {
  const text = (body ?? '')
    .replace(EXCERPT_IMAGE_PATTERN, '')
    .replace(EXCERPT_HTML_PATTERN, ' ')
    .replace(EXCERPT_MARKUP_PATTERN, ' ')
    .replace(EXCERPT_LINK_PATTERN, '$1')
    .replace(EXCERPT_WHITESPACE_PATTERN, ' ')
    .trim();
  if (!text) return undefined;
  return text.length > maxLength
    ? `${text.slice(0, maxLength).trimEnd()}…`
    : text;
}

/**
 * Deep card module: one interface behind which excerpt, image, date-field
 * (`time` vs `date`) and file attachment differences live. Callers map
 * collections with {@link toCards} instead of re-implementing the mapping.
 */

/** Absorbs the `time` vs `date` schema difference behind the seam.
 * Coerces date-like strings/numbers; invalid or missing values yield undefined. */
export function getEntryDate(entry: CardEntry): Date | undefined {
  const data = entry.data as { time?: unknown; date?: unknown };
  return coerceDate(data.time ?? data.date);
}

function coerceDate(value: unknown): Date | undefined {
  if (value instanceof Date)
    return Number.isNaN(value.valueOf()) ? undefined : value;
  if (typeof value === 'string' || typeof value === 'number') {
    const parsed = new Date(value);
    return Number.isNaN(parsed.valueOf()) ? undefined : parsed;
  }
  return undefined;
}

/** Explicit `description` wins; otherwise the excerpt derives from the body. */
export function getEntryExcerpt(
  entry: CardEntry,
  maxLength = 180
): string | undefined {
  const data = entry.data as { description?: unknown };
  if (typeof data.description === 'string' && data.description.trim() !== '')
    return data.description;
  return getBodyExcerpt(entry.body, maxLength);
}

/** First body image, if any. */
export function getEntryImage(entry: CardEntry): string | undefined {
  return getBodyImages(entry.body)[0];
}

/** File attachments mapped to `{ name, href }`; undefined when absent. */
export function getEntryAttachments(
  entry: CardEntry
): CardAttachment[] | undefined {
  const raw = (entry.data as { attachments?: unknown }).attachments;
  if (!Array.isArray(raw)) return undefined;
  const mapped = raw
    .filter((file): file is string => typeof file === 'string')
    .map((file) => ({ name: file.split('/').pop() || file, href: file }));
  return mapped.length > 0 ? mapped : undefined;
}

export interface ToCardOptions {
  /** Defaults to true; row/archive paths pass false to skip body parsing. */
  includeExcerpt?: boolean;
  includeImages?: boolean;
  includeAttachments?: boolean;
}

export function toCard(
  entry: CardEntry,
  href?: string,
  maxLengthOrOptions: number | ToCardOptions = 180
): CardItem {
  const options: ToCardOptions & { maxLength?: number } =
    typeof maxLengthOrOptions === 'number'
      ? { maxLength: maxLengthOrOptions }
      : maxLengthOrOptions;
  const {
    maxLength = 180,
    includeExcerpt = true,
    includeImages = true,
    includeAttachments = true,
  } = options;
  const images = includeImages ? getBodyImages(entry.body) : [];
  const item: CardItem = { title: entry.data.title, images };
  if (href !== undefined) item.href = href;
  if (includeExcerpt) {
    const excerpt = getEntryExcerpt(entry, maxLength);
    if (excerpt !== undefined) item.excerpt = excerpt;
  }
  const date = getEntryDate(entry);
  if (date !== undefined) item.date = date;
  const image = images[0];
  if (image !== undefined) item.image = image;
  if (includeAttachments) {
    const attachments = getEntryAttachments(entry);
    if (attachments !== undefined) item.attachments = attachments;
  }
  return item;
}

export function toCards(
  entries: readonly CardEntry[],
  hrefFor: (entry: CardEntry) => string | undefined,
  maxLengthOrOptions: number | ToCardOptions = 180
): CardItem[] {
  return entries.map((entry) =>
    toCard(entry, hrefFor(entry), maxLengthOrOptions)
  );
}
