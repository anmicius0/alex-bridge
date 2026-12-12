import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  formatDate,
  formatDateList,
  formatTime,
  getStartTime,
} from '../src/lib/format.ts';

test('dates use the German long formats', () => {
  assert.equal(formatDate('2026-10-07'), '7. Oktober 2026');
  assert.equal(formatDate('2026-10-07', 'full'), 'Mittwoch, 7. Oktober 2026');
  assert.equal(formatDate('2026-10', 'month'), 'Oktober 2026');
});

test('date lists do not repeat months and years', () => {
  assert.equal(formatDateList([]), '');
  assert.equal(formatDateList(['2026-11-01']), '1. November 2026');
  assert.equal(
    formatDateList(['2026-10-07', '2026-10-14', '2026-10-21']),
    '7., 14. und 21. Oktober 2026'
  );
  assert.equal(
    formatDateList(['2026-12-29', '2027-01-05']),
    '29. Dezember 2026 und 5. Januar 2027'
  );
});

test('times drop the leading zero but stay sortable', () => {
  assert.equal(formatTime('09:30', '10:00'), '9:30 bis 10:00 Uhr');
  assert.equal(getStartTime('9:30 bis 10:00 Uhr'), '09:30');
  assert.equal(getStartTime('Uhrzeit nicht angegeben'), undefined);
});
