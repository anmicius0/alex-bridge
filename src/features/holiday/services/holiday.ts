import { getCollection, type CollectionEntry } from 'astro:content';
import { ErrorHandler } from '@lib/error-handler';

interface HolidayGroups {
  upcoming: CollectionEntry<'holiday'>[];
  past: CollectionEntry<'holiday'>[];
}

/**
 * Retrieves all holiday entries sorted chronologically.
 */
export async function getAllHolidays(): Promise<CollectionEntry<'holiday'>[]> {
  const result = await ErrorHandler.safeExecute(
    function () {
      return getCollection('holiday');
    },
    { context: 'holiday/getAll' }
  );

  if (!result.success || !result.data) {
    return [];
  }

  return result.data.sort(function (a, b) {
    return a.data.time.valueOf() - b.data.time.valueOf();
  });
}

/**
 * Categorizes holidays into upcoming and past groups relative to the current date.
 */
export async function getHolidayGroups(): Promise<HolidayGroups> {
  const allHolidays = await getAllHolidays();
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const upcoming = allHolidays.filter(function (holiday) {
    const day = new Date(holiday.data.time);
    day.setHours(0, 0, 0, 0);
    return day >= today;
  });

  const past = allHolidays
    .filter(function (holiday) {
      const day = new Date(holiday.data.time);
      day.setHours(0, 0, 0, 0);
      return day < today;
    })
    .reverse();

  return { upcoming, past };
}
