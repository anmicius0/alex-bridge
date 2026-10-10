import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  getEntryAttachments,
  getEntryDate,
  getEntryExcerpt,
  getEntryImage,
  toCard,
  toCards,
} from '../src/lib/content.ts';

function entry(data, body = '', id = 'x') {
  return { id, data, body };
}

test('blog entry maps through one interface: time, excerpt, first image', () => {
  const time = new Date('2026-01-02T00:00:00Z');
  const card = toCard(
    entry({ title: 'Blog', time }, 'Hello **world** ![alt](pic.jpg) tail'),
    '/blog/x'
  );
  assert.equal(card.href, '/blog/x');
  assert.equal(card.title, 'Blog');
  assert.equal(card.excerpt, 'Hello world tail');
  assert.equal(card.date, time);
  assert.equal(card.image, 'pic.jpg');
  assert.deepEqual(card.images, ['pic.jpg']);
  assert.equal(card.attachments, undefined);
});

test('quiz entry without date leaves date undefined', () => {
  const card = toCard(
    entry({ title: 'Quiz?' }, 'What is *bridge*?'),
    '/quiz/x'
  );
  assert.equal(card.date, undefined);
  assert.equal(card.excerpt, 'What is bridge ?');
});

test('file description wins over body; attachments map to name/href', () => {
  const date = new Date('2026-03-04T00:00:00Z');
  const card = toCard(
    entry(
      {
        title: 'Doc',
        date,
        description: 'Explicit description',
        attachments: ['/files/a.pdf', 'nested/b.pdf'],
      },
      'Body that must be ignored ![i](x.png)'
    )
  );
  assert.equal(card.href, undefined);
  assert.equal(card.excerpt, 'Explicit description');
  assert.equal(card.date, date);
  assert.deepEqual(card.attachments, [
    { name: 'a.pdf', href: '/files/a.pdf' },
    { name: 'b.pdf', href: 'nested/b.pdf' },
  ]);
});

test('empty description falls back to body excerpt', () => {
  const card = toCard(
    entry({ title: 'Doc', description: '   ' }, 'Fallback *text*')
  );
  assert.equal(card.excerpt, 'Fallback text');
});

test('empty body yields no excerpt and no image', () => {
  const card = toCard(
    entry({ title: 'Empty', time: new Date() }, ''),
    '/blog/x'
  );
  assert.equal(card.excerpt, undefined);
  assert.equal(card.image, undefined);
  assert.deepEqual(card.images, []);
});

test('getEntryDate absorbs the time vs date schema difference', () => {
  const time = new Date('2026-05-01T00:00:00Z');
  const date = new Date('2026-06-01T00:00:00Z');
  assert.equal(getEntryDate(entry({ title: 'a', time })), time);
  assert.equal(getEntryDate(entry({ title: 'b', date })), date);
  assert.equal(getEntryDate(entry({ title: 'c' })), undefined);
});

test('getEntryDate coerces date-like strings and rejects invalid values', () => {
  const coerced = getEntryDate(entry({ title: 's', time: '2026-05-01' }));
  assert.ok(coerced instanceof Date);
  assert.equal(coerced.toISOString(), '2026-05-01T00:00:00.000Z');
  assert.equal(
    getEntryDate(entry({ title: 'bad', time: 'not-a-date' })),
    undefined
  );
  assert.equal(getEntryDate(entry({ title: 'bad2', date: '' })), undefined);
  assert.equal(getEntryDate(entry({ title: 'bad3', time: null })), undefined);
});

test('toCard options skip excerpt/images/attachments for row paths', () => {
  const card = toCard(
    entry({ title: 'Row', time: new Date('2026-01-01') }, 'Body ![i](x.png)'),
    '/blog/x',
    { includeExcerpt: false, includeImages: false, includeAttachments: false }
  );
  assert.equal(card.excerpt, undefined);
  assert.equal(card.image, undefined);
  assert.deepEqual(card.images, []);
  assert.equal(card.attachments, undefined);
  assert.equal(card.title, 'Row');
  assert.equal(card.href, '/blog/x');
});

test('toCard with numeric maxLength still works', () => {
  const card = toCard(
    entry({ title: 'T', time: new Date() }, 'Short body'),
    '/blog/x',
    10
  );
  assert.equal(card.excerpt, 'Short body');
});

test('toCards threads hrefs and computes each excerpt once', () => {
  const cards = toCards(
    [
      entry({ title: 'One', time: new Date() }, 'First ![i](1.png)'),
      entry({ title: 'Two', time: new Date() }, 'Second'),
    ],
    (e) => `/blog/${e.id}`
  );
  assert.equal(cards.length, 2);
  assert.equal(cards[0]?.href, '/blog/x');
  assert.equal(cards[0]?.image, '1.png');
  assert.equal(cards[1]?.image, undefined);
});

test('helpers agree with toCard on one entry', () => {
  const e = entry({ title: 'T', time: new Date() }, 'Hi ![i](h.png)');
  const card = toCard(e, '/blog/x');
  assert.equal(getEntryExcerpt(e), card.excerpt);
  assert.equal(getEntryImage(e), card.image);
  assert.equal(getEntryDate(e), card.date);
  assert.equal(getEntryAttachments(e), undefined);
});
