/** Images and excerpts are derived from the Markdown body to keep content metadata small. */
import type { CardCollection, CollectionEntry } from '@lib/schemas';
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
/** Photo credits (`<small>` lines) are never content — drop before excerpting. */
const EXCERPT_CREDIT_PATTERN = /<small>[\s\S]*?<\/small>/g;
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
    .replace(EXCERPT_CREDIT_PATTERN, ' ')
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
 * The `detail` option keeps row-level callers from paying for body parsing
 * they never render.
 */

/** How much of the card to compute: full, excerpt-only, or title+date. */
export type CardDetail = 'full' | 'summary' | 'row';

export interface CardOptions {
  maxLength?: number;
  /**
   * `full` computes excerpt, images and attachments; `summary` computes the
   * excerpt but skips images and attachments; `row` computes title, link
   * and date only, without touching the Markdown body.
   */
  detail?: CardDetail;
}

function resolveOptions(options?: number | CardOptions): {
  maxLength: number;
  detail: CardDetail;
} {
  if (typeof options === 'number')
    return { maxLength: options, detail: 'full' };
  return {
    maxLength: options?.maxLength ?? 90,
    detail: options?.detail ?? 'full',
  };
}

/** Absorbs the `time` vs `date` schema difference behind the seam. */
export function getEntryDate(entry: CardEntry): Date | undefined {
  const data = entry.data as { time?: unknown; date?: unknown };
  if (data.time instanceof Date) return data.time;
  if (data.date instanceof Date) return data.date;
  return undefined;
}

/** Explicit `description` wins; otherwise the excerpt derives from the body. */
export function getEntryExcerpt(
  entry: CardEntry,
  maxLength = 90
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

/** Alt text of the first body image; empty when the image has none. */
export function getEntryImageAlt(entry: CardEntry): string {
  const match = /!\[([^\]]*)\]\(/.exec(entry.body ?? '');
  return match?.[1]?.trim() ?? '';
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

export function toCard(
  entry: CardEntry,
  href?: string,
  options?: number | CardOptions
): CardItem {
  const { maxLength, detail } = resolveOptions(options);
  const item: CardItem = { title: entry.data.title, images: [] };
  if (href !== undefined) item.href = href;
  const date = getEntryDate(entry);
  if (date !== undefined) item.date = date;
  if (detail === 'row') return item;
  const excerpt = getEntryExcerpt(entry, maxLength);
  if (excerpt !== undefined) item.excerpt = excerpt;
  if (detail === 'summary') return item;
  const images = getBodyImages(entry.body);
  item.images = images;
  const image = images[0];
  if (image !== undefined) item.image = image;
  const attachments = getEntryAttachments(entry);
  if (attachments !== undefined) item.attachments = attachments;
  return item;
}

export function toCards(
  entries: readonly CardEntry[],
  hrefFor: (entry: CardEntry) => string | undefined,
  options?: number | CardOptions
): CardItem[] {
  return entries.map((entry) => toCard(entry, hrefFor(entry), options));
}

/** Row-level card: title, link and date only — no body parsing. */
export function toRowCard(entry: CardEntry, href?: string): CardItem {
  return toCard(entry, href, { detail: 'row' });
}

/** Row-level cards for archive lists that render title + date only. */
export function toRowCards(
  entries: readonly CardEntry[],
  hrefFor: (entry: CardEntry) => string | undefined
): CardItem[] {
  return entries.map((entry) => toRowCard(entry, hrefFor(entry)));
}

/** True when the card carries file attachments. */
export function hasAttachments(item: Pick<CardItem, 'attachments'>): boolean {
  return !!item.attachments && item.attachments.length > 0;
}
