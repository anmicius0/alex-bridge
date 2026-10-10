export interface ScheduleEntry {
  /** ISO date, e.g. 2026-11-04 */
  date: string;
  /** Start time, e.g. 19:00 */
  time?: string;
  title: string;
  /** Detail sub-page, e.g. /kurse/offene-trainingsrunde */
  href?: string;
  /** Series name shared by grouped entries, e.g. Themenreihe title */
  series?: string;
  /** Position within the series, e.g. Teil 1 von 4 */
  part?: string;
}

// SCHEDULE SLOT: the user sends the class schedule; add one entry per event,
// sorted ascending by date. Each entry may link to a detail sub-page at
// src/pages/kurse/<slug>.astro. Leave the list empty until dates arrive.
// Shared by the course list (/kurse) and the homepage course index.
export const schedule: ScheduleEntry[] = [
  {
    date: '2026-10-12',
    time: '11:15',
    title: 'Online-Webinar: Gegenreizung auf 1- und 2-Stufe',
    href: '/kurse/grundprinzipien-gegenreizung',
    series: 'Themenreihe · Grundprinzipien in der Gegenreizung',
    part: 'Teil 1 von 4',
  },
  {
    date: '2026-10-14',
    time: '10:00',
    title:
      'Online-Webinar: Das zweite Gebot des Eröffners — Wiedergebot, Zweifärber',
    href: '/kurse/ungestoerte-reizung',
    series: 'Webinarreihe · Verbessern Sie Ihre Reizung',
    part: 'Teil 1 von 4',
  },
  {
    date: '2026-10-14',
    time: '17:00',
    title: 'Online-Webinar: Blattbewertung nach Stichen — Weiterreizung',
    href: '/kurse/blattbewertung',
    series: 'Themenreihe · Die Blattbewertung',
    part: 'Teil II von IV',
  },
  {
    date: '2026-10-19',
    time: '11:15',
    title: 'Online-Webinar: Informations-, Negativ- und Responsivkontra',
    href: '/kurse/grundprinzipien-gegenreizung',
    series: 'Themenreihe · Grundprinzipien in der Gegenreizung',
    part: 'Teil 2 von 4',
  },
  {
    date: '2026-10-21',
    time: '10:00',
    title:
      'Online-Webinar: Das zweite Gebot des Antwortenden — 3./4. Farbe forcing',
    href: '/kurse/ungestoerte-reizung',
    series: 'Webinarreihe · Verbessern Sie Ihre Reizung',
    part: 'Teil 2 von 4',
  },
  {
    date: '2026-10-21',
    time: '17:00',
    title: 'Online-Webinar: Moderne Hand-Evaluation — LTC, Cover Cards',
    href: '/kurse/blattbewertung',
    series: 'Themenreihe · Die Blattbewertung',
    part: 'Teil III von IV',
  },
  {
    date: '2026-10-26',
    time: '11:15',
    title: 'Online-Webinar: Wettbewerbsreizung',
    href: '/kurse/grundprinzipien-gegenreizung',
    series: 'Themenreihe · Grundprinzipien in der Gegenreizung',
    part: 'Teil 3 von 4',
  },
  {
    date: '2026-10-28',
    time: '10:00',
    title: 'Online-Webinar: Forcing, einladend oder schwach?',
    href: '/kurse/ungestoerte-reizung',
    series: 'Webinarreihe · Verbessern Sie Ihre Reizung',
    part: 'Teil 3 von 4',
  },
  {
    date: '2026-10-28',
    time: '17:00',
    title: 'Online-Webinar: Blattbewertung — Praktische Übungen',
    href: '/kurse/blattbewertung',
    series: 'Themenreihe · Die Blattbewertung',
    part: 'Teil IV von IV',
  },
  {
    date: '2026-11-01',
    time: '12:00',
    title:
      'Bridge-Seminar: Keine Angst vor Sans-Atout — Alleinspieltechnik in Lübeck',
    href: '/kurse/sans-atout-luebeck',
  },
  {
    date: '2026-11-02',
    time: '11:15',
    title: 'Online-Webinar: Sperransagen in der Gegenreizung',
    href: '/kurse/grundprinzipien-gegenreizung',
    series: 'Themenreihe · Grundprinzipien in der Gegenreizung',
    part: 'Teil 4 von 4',
  },
  {
    date: '2026-11-05',
    time: '10:00',
    title: 'Online-Webinar: Stopperfrage — Stopper in der Reizung zeigen',
    href: '/kurse/ungestoerte-reizung',
    series: 'Webinarreihe · Verbessern Sie Ihre Reizung',
    part: 'Teil 4 von 4',
  },
];

/** Entries on or after today, in listed (ascending) order. */
export function getUpcomingSchedule(
  today = new Date().toISOString().slice(0, 10)
): ScheduleEntry[] {
  return schedule.filter((entry) => isScheduleEntryUpcoming(entry, today));
}

const SCHEDULE_DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;
const SCHEDULE_TIME_PATTERN = /^\d{2}:\d{2}$/;

/** Parses a schedule `YYYY-MM-DD` date; undefined when the shape is invalid. */
export function parseScheduleDate(iso: string): Date | undefined {
  if (!SCHEDULE_DATE_PATTERN.test(iso)) return undefined;
  const parsed = new Date(`${iso}T00:00:00`);
  return Number.isNaN(parsed.valueOf()) ? undefined : parsed;
}

/** True when the entry date is valid and on/after `today` (`YYYY-MM-DD`). */
export function isScheduleEntryUpcoming(
  entry: ScheduleEntry,
  today: string
): boolean {
  if (!SCHEDULE_DATE_PATTERN.test(entry.date)) return false;
  return entry.date >= today;
}

/** Shared German long-date format behind the schedule module's interface. */
export function formatGermanDate(date: Date): string {
  return date.toLocaleDateString('de-DE', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export const formatScheduleDate = (iso: string): string => {
  const parsed = parseScheduleDate(iso);
  return parsed ? formatGermanDate(parsed) : iso;
};

/** Validated `datetime` attribute value; undefined when date/time are malformed. */
export function scheduleDatetime(entry: ScheduleEntry): string | undefined {
  if (!SCHEDULE_DATE_PATTERN.test(entry.date)) return undefined;
  if (entry.time === undefined) return entry.date;
  if (!SCHEDULE_TIME_PATTERN.test(entry.time)) return entry.date;
  return `${entry.date}T${entry.time}`;
}

export interface ScheduleListItem {
  datetime?: string;
  timeLabel?: string;
  kicker?: string;
  title: string;
  href?: string;
}

/** Deep schedule module: list rows derive here so callers never hand-build datetimes. */
export function toScheduleItems(
  entries: readonly ScheduleEntry[]
): ScheduleListItem[] {
  return entries.map((entry) => ({
    datetime: scheduleDatetime(entry),
    timeLabel: `${formatScheduleDate(entry.date)}${entry.time ? ` · ${entry.time} Uhr` : ''}`,
    kicker:
      entry.series !== undefined
        ? `${entry.series}${entry.part ? ` · ${entry.part}` : ''}`
        : undefined,
    title: entry.title,
    href: entry.href,
  }));
}
