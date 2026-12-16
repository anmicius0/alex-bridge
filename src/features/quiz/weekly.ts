/** Monday-based week number since the Unix epoch, for the Berlin calendar day. */
export function berlinWeekNumber(now: Date = new Date()): number {
  const iso = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Europe/Berlin',
  }).format(now);
  const [year = 1970, month = 1, day = 1] = iso.split('-').map(Number);
  const days = Math.floor(Date.UTC(year, month - 1, day) / 86_400_000);
  // 1970-01-01 was a Thursday, so shift by 3 to start weeks on Monday.
  return Math.floor((days + 3) / 7);
}

/** Pick one item per Berlin week, rotating through `itemsOldestFirst`. */
export function pickWeeklyItem<T>(
  itemsOldestFirst: readonly T[],
  now: Date = new Date()
): T | undefined {
  if (itemsOldestFirst.length === 0) return undefined;
  return itemsOldestFirst[berlinWeekNumber(now) % itemsOldestFirst.length];
}
