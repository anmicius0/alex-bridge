import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  berlinWeekNumber,
  pickWeeklyItem,
} from '../src/features/quiz/weekly.ts';

test('the week changes on Monday in Berlin time', () => {
  const sunday = berlinWeekNumber(new Date('2026-12-13T12:00:00+01:00'));
  const monday = berlinWeekNumber(new Date('2026-12-14T00:30:00+01:00'));
  const sunday2 = berlinWeekNumber(new Date('2026-12-20T23:30:00+01:00'));
  assert.equal(monday, sunday + 1);
  assert.equal(sunday2, monday);
});

test('uses the Berlin day, not the UTC day', () => {
  // 23:30 UTC on Sunday is already Monday 00:30 in Berlin.
  const berlin = berlinWeekNumber(new Date('2026-12-13T23:30:00Z'));
  const before = berlinWeekNumber(new Date('2026-12-13T12:00:00Z'));
  assert.equal(berlin, before + 1);
});

test('rotates through the items and wraps around', () => {
  const items = ['a', 'b', 'c'];
  const week = new Date('2026-12-16T12:00:00+01:00');
  const next = new Date('2026-12-23T12:00:00+01:00');
  const i = berlinWeekNumber(week) % 3;
  assert.equal(pickWeeklyItem(items, week), items[i]);
  assert.equal(pickWeeklyItem(items, next), items[(i + 1) % 3]);
  assert.equal(
    pickWeeklyItem(items, new Date('2026-12-17T08:00:00+01:00')),
    items[i]
  );
});

test('no items means no pick', () => {
  assert.equal(pickWeeklyItem([]), undefined);
});
