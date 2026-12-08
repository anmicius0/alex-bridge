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
// src/app/kurse/<slug>/page.tsx. Leave the list empty until dates arrive.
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
    title: 'Online-Webinar: Informations-, Negativ- und Responsivekontra',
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
  return schedule.filter((entry) => entry.date >= today);
}

export const formatScheduleDate = (iso: string) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString('de-DE', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
