import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  formatGermanDate,
  formatScheduleDate,
  getUpcomingSchedule,
  isScheduleEntryUpcoming,
  parseScheduleDate,
  schedule,
  scheduleDatetime,
  toScheduleItems,
} from '../src/features/calendar/schedule.ts';

test('parseScheduleDate accepts YYYY-MM-DD and rejects malformed input', () => {
  const parsed = parseScheduleDate('2026-11-04');
  assert.ok(parsed instanceof Date);
  assert.equal(parsed.toISOString(), '2026-11-04T00:00:00.000Z');
  assert.equal(parseScheduleDate('11-04-2026'), undefined);
  assert.equal(parseScheduleDate('2026-13-01'), undefined);
  assert.equal(parseScheduleDate(''), undefined);
  assert.equal(parseScheduleDate('2026-11-04T00:00:00'), undefined);
});

test('isScheduleEntryUpcoming compares lexicographically on valid dates only', () => {
  const entry = (date) => ({ date, title: 't' });
  assert.equal(
    isScheduleEntryUpcoming(entry('2026-11-04'), '2026-11-04'),
    true
  );
  assert.equal(
    isScheduleEntryUpcoming(entry('2026-11-05'), '2026-11-04'),
    true
  );
  assert.equal(
    isScheduleEntryUpcoming(entry('2026-10-31'), '2026-11-04'),
    false
  );
  assert.equal(isScheduleEntryUpcoming(entry('invalid'), '2026-11-04'), false);
});

test('getUpcomingSchedule filters on injected today', () => {
  const today = '2026-10-14';
  const upcoming = getUpcomingSchedule(today);
  assert.ok(upcoming.length > 0);
  assert.ok(upcoming.every((e) => e.date >= today));
  // First entry is on or after today
  assert.equal(upcoming[0]?.date, '2026-10-14');
});

test('formatScheduleDate returns German long date for valid ISO', () => {
  const formatted = formatScheduleDate('2026-11-04');
  assert.match(formatted, /Mittwoch/);
  assert.match(formatted, /4\. November 2026/);
});

test('formatScheduleDate returns raw string for invalid input', () => {
  assert.equal(formatScheduleDate('not-a-date'), 'not-a-date');
});

test('formatGermanDate formats a Date in de-DE', () => {
  const formatted = formatGermanDate(new Date('2026-11-04T00:00:00'));
  assert.match(formatted, /Mittwoch/);
  assert.match(formatted, /4\. November 2026/);
});

test('scheduleDatetime returns date only when time is absent', () => {
  assert.equal(
    scheduleDatetime({ date: '2026-11-04', title: 't' }),
    '2026-11-04'
  );
});

test('scheduleDatetime returns full datetime when time is present', () => {
  assert.equal(
    scheduleDatetime({ date: '2026-11-04', time: '19:00', title: 't' }),
    '2026-11-04T19:00'
  );
});

test('scheduleDatetime returns date only when time is malformed', () => {
  assert.equal(
    scheduleDatetime({ date: '2026-11-04', time: '7pm', title: 't' }),
    '2026-11-04'
  );
});

test('scheduleDatetime returns undefined for invalid date', () => {
  assert.equal(scheduleDatetime({ date: 'bad', title: 't' }), undefined);
});

test('toScheduleItems maps schedule entries to EntryList rows', () => {
  const items = toScheduleItems(schedule);
  assert.equal(items.length, schedule.length);
  const first = items[0];
  assert.equal(first.datetime, '2026-10-12T11:15');
  assert.equal(first.title, schedule[0]?.title);
  assert.equal(first.href, schedule[0]?.href);
  assert.match(first.kicker, /Themenreihe/);
  assert.match(first.timeLabel, /Montag/);
  assert.match(first.timeLabel, /11:15 Uhr/);
});

test('toScheduleItems handles entries without series/part/time', () => {
  const items = toScheduleItems([{ date: '2026-11-01', title: 'Seminar' }]);
  assert.equal(items[0]?.kicker, undefined);
  assert.equal(items[0]?.datetime, '2026-11-01');
  assert.match(items[0]?.timeLabel ?? '', /Sonntag/);
  assert.doesNotMatch(items[0]?.timeLabel ?? '', /Uhr/);
});
