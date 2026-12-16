/** The only date and time formats used on the site (see DESIGN.md). */
const dateStyles = {
  /** 7. Oktober 2026 */
  long: { day: 'numeric', month: 'long', year: 'numeric' },
  /** Mittwoch, 7. Oktober 2026 */
  full: { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' },
  /** Mittwoch, 7. Oktober: table rows whose year is clear from context */
  weekday: { weekday: 'long', day: 'numeric', month: 'long' },
  /** 7. Oktober: table rows whose weekday and year are clear from context */
  day: { day: 'numeric', month: 'long' },
  /** Mi., 7. Okt.: only where space is tight */
  short: { weekday: 'short', day: 'numeric', month: 'short' },
  /** Oktober 2026 */
  month: { month: 'long', year: 'numeric' },
} satisfies Record<string, Intl.DateTimeFormatOptions>;

export type DateStyle = keyof typeof dateStyles;

/** Accepts a Date or an ISO date (`2026-10-07`); always a German label. */
export function formatDate(date: Date | string, style: DateStyle = 'long') {
  return new Date(date).toLocaleDateString('de-DE', {
    ...dateStyles[style],
    timeZone: 'UTC',
  });
}

const joinGerman = (items: string[]) =>
  items.length < 2
    ? (items[0] ?? '')
    : `${items.slice(0, -1).join(', ')} und ${items.at(-1)}`;

/** `7., 14. und 21. Oktober 2026`; months and years are not repeated. */
export function formatDateList(isoDates: readonly string[]) {
  const months: { key: string; days: string[] }[] = [];
  for (const iso of isoDates) {
    const key = iso.slice(0, 7);
    const day = `${Number(iso.slice(8, 10))}.`;
    const current = months.at(-1);
    if (current?.key === key) current.days.push(day);
    else months.push({ key, days: [day] });
  }

  return joinGerman(
    months.map(({ key, days }, index) => {
      const [month, year] = formatDate(`${key}-01`, 'month').split(' ');
      const yearChanges = months[index + 1]?.key.slice(0, 4) !== year;
      return `${joinGerman(days)} ${month}${yearChanges ? ` ${year}` : ''}`;
    })
  );
}

const trimHour = (time: string) => time.replace(/^0(?=\d:)/, '');

/** `9:30 bis 10:00 Uhr`, or `9:30 Uhr` without an end time. */
export const formatTime = (start: string, end?: string) =>
  `${trimHour(start)}${end ? ` bis ${trimHour(end)}` : ''} Uhr`;

/** Start of a time label as sortable `HH:MM`, e.g. for `<time dateTime>`. */
export const getStartTime = (label: string) =>
  label.match(/\d{1,2}:\d{2}/)?.[0].padStart(5, '0');

/** End of a time label as sortable `HH:MM`, e.g. `10:00` for `9:30 bis 10:00 Uhr`. */
export const getEndTime = (label: string) =>
  label.match(/bis (\d{1,2}:\d{2})/)?.[1]?.padStart(5, '0');
