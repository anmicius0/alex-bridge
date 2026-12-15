import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  getBerlinToday,
  getSessionsFor,
  isScheduledEventSlug,
  isScheduledSessionSlug,
  sessionSlug,
} from '../src/features/calendar/calendar.ts';

test('getBerlinToday rolls over at Berlin midnight, not UTC', () => {
  // CET (UTC+1): 22:59Z is 23:59 in Berlin, 23:00Z is already the next day.
  assert.equal(getBerlinToday(new Date('2026-12-15T22:59:00Z')), '2026-12-15');
  assert.equal(getBerlinToday(new Date('2026-12-15T23:00:00Z')), '2026-12-16');
  // CEST (UTC+2): 21:59Z vs 22:00Z.
  assert.equal(getBerlinToday(new Date('2026-07-01T21:59:00Z')), '2026-07-01');
  assert.equal(getBerlinToday(new Date('2026-07-01T22:00:00Z')), '2026-07-02');
});

test('getSessionsFor returns only the course sessions, sorted', () => {
  const entries = [
    { date: '2027-02-01', time: '10:00', title: 'c', href: '/kurse/a' },
    { date: '2027-01-01', time: '12:00', title: 'b', href: '/kurse/a' },
    { date: '2027-01-01', time: '09:00', title: 'a', href: '/kurse/a' },
    { date: '2027-01-01', title: 'x', href: '/kurse/b' },
  ];
  assert.deepEqual(
    getSessionsFor('/kurse/a', entries).map((e) => e.title),
    ['a', 'b', 'c']
  );
  assert.deepEqual(getSessionsFor('/kurse/none', entries), []);
});

test('real schedule is sorted ascending', () => {
  const dates = getSessionsFor('/kurse/ungestoerte-reizung').map((e) => e.date);
  assert.deepEqual(dates, dates.toSorted());
  assert.ok(dates.length > 0);
});

test('isScheduledEventSlug matches scheduled course pages only', () => {
  const entries = [{ date: '2027-01-01', title: 'a', href: '/kurse/a' }];
  assert.equal(isScheduledEventSlug('kurse/a', entries), true);
  assert.equal(isScheduledEventSlug('/kurse/a', entries), true);
  assert.equal(isScheduledEventSlug('kurse/zzz', entries), false);
});

test('isScheduledSessionSlug accepts future scheduled sessions only', () => {
  const entries = [
    { date: '2027-01-05', title: 'a', href: '/kurse/a' },
    { date: '2027-01-12', title: 'b', href: '/kurse/a' },
  ];
  const ok = (slug, today = '2027-01-05') =>
    isScheduledSessionSlug(slug, today, entries);
  assert.equal(ok('kurse/a/2027-01-05'), true);
  assert.equal(ok('kurse/a/2027-01-12'), true);
  assert.equal(ok('kurse/a/2027-01-05', '2027-01-06'), false);
  assert.equal(ok('kurse/a/2027-01-06'), false);
  assert.equal(ok('kurse/b/2027-01-05'), false);
  assert.equal(ok('kurse/a'), false);
  assert.equal(ok('holiday/x/2027-01-05'), false);
  assert.equal(sessionSlug('/kurse/a', '2027-01-05'), 'kurse/a/2027-01-05');
});
