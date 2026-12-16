import { schedule, type ScheduleEntry } from './schedule';

export type { ScheduleEntry };

const berlinDate = new Intl.DateTimeFormat('en-CA', {
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  timeZone: 'Europe/Berlin',
});

/** Today's ISO date (YYYY-MM-DD) in Europe/Berlin. `now` is injectable. */
export function getBerlinToday(now: Date = new Date()): string {
  const parts = berlinDate.formatToParts(now);
  const part = (type: string) =>
    parts.find((value) => value.type === type)?.value;
  return part('year') + '-' + part('month') + '-' + part('day');
}

function compareEntries(a: ScheduleEntry, b: ScheduleEntry): number {
  return (
    a.date.localeCompare(b.date) || (a.time ?? '').localeCompare(b.time ?? '')
  );
}

/** All scheduled sessions, sorted ascending by date then start time. */
export function getSchedule(
  entries: readonly ScheduleEntry[] = schedule
): ScheduleEntry[] {
  return entries.toSorted(compareEntries);
}

/** Sessions of one course page (matched by href), sorted ascending. */
export function getSessionsFor(
  courseHref: string,
  entries: readonly ScheduleEntry[] = schedule
): ScheduleEntry[] {
  return getSchedule(entries.filter((entry) => entry.href === courseHref));
}

/** Course hrefs that have at least one scheduled session. */
export function getCourseHrefs(
  entries: readonly ScheduleEntry[] = schedule
): string[] {
  return [
    ...new Set(entries.flatMap((entry) => (entry.href ? [entry.href] : []))),
  ];
}

/**
 * Whether an event slug (e.g. `kurse/blitzseminare`) refers to a scheduled
 * course page.
 */
export function isScheduledEventSlug(
  slug: string,
  entries: readonly ScheduleEntry[] = schedule
): boolean {
  return getCourseHrefs(entries).includes(`/${slug.replace(/^\//, '')}`);
}

/** Event slug of one session, e.g. `kurse/blitzseminare/2027-01-05`. */
export function sessionSlug(courseHref: string, date: string): string {
  return `${courseHref.replace(/^\//, '')}/${date}`;
}

/**
 * Whether a slug like `kurse/blitzseminare/2027-01-05` names a scheduled
 * session of a course page that is not before `today` (ISO date).
 */
export function isScheduledSessionSlug(
  slug: string,
  today: string,
  entries: readonly ScheduleEntry[] = schedule
): boolean {
  const match = /^\/?(kurse\/[^/]+)\/(\d{4}-\d{2}-\d{2})$/.exec(slug);
  if (!match) return false;
  const [, course, date] = match;
  return (
    date !== undefined &&
    date >= today &&
    entries.some((entry) => entry.href === `/${course}` && entry.date === date)
  );
}
