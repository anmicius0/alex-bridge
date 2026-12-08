import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  getEntryAttachments,
  getEntryDate,
  getEntryExcerpt,
  getEntryImage,
  hasAttachments,
  toCard,
  toCards,
  toRowCard,
  toRowCards,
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

test('row detail skips body parsing: title, href and date only', () => {
  const time = new Date('2026-01-02T00:00:00Z');
  const card = toCard(
    entry(
      {
        title: 'Row',
        time,
        description: 'Must be ignored',
        attachments: ['/files/a.pdf'],
      },
      'Body ![i](pic.jpg) that must be ignored'
    ),
    '/blog/x',
    { detail: 'row' }
  );
  assert.equal(card.title, 'Row');
  assert.equal(card.href, '/blog/x');
  assert.equal(card.date, time);
  assert.equal(card.excerpt, undefined);
  assert.equal(card.image, undefined);
  assert.deepEqual(card.images, []);
  assert.equal(card.attachments, undefined);
});

test('summary detail keeps the excerpt but skips images and attachments', () => {
  const card = toCard(
    entry(
      {
        title: 'Summary',
        time: new Date('2026-01-02T00:00:00Z'),
        attachments: ['/files/a.pdf'],
      },
      'Hello ![i](pic.jpg) tail'
    ),
    '/blog/x',
    { detail: 'summary' }
  );
  assert.equal(card.excerpt, 'Hello tail');
  assert.equal(card.image, undefined);
  assert.deepEqual(card.images, []);
  assert.equal(card.attachments, undefined);
});

test('numeric third argument still sets maxLength', () => {
  const card = toCard(entry({ title: 'T' }, 'Hello world'), undefined, 5);
  assert.equal(card.excerpt, 'Hello…');
});

test('toRowCard and toRowCards map rows without excerpts', () => {
  const time = new Date('2026-01-02T00:00:00Z');
  const single = toRowCard(entry({ title: 'One', time }, 'Body'), '/x');
  assert.equal(single.excerpt, undefined);
  assert.deepEqual(single.images, []);
  const rows = toRowCards(
    [entry({ title: 'One', time }, 'First'), entry({ title: 'Two' }, 'Second')],
    (e) => `/blog/${e.id}`
  );
  assert.equal(rows.length, 2);
  assert.equal(rows[0]?.href, '/blog/x');
  assert.equal(rows[0]?.date, time);
  assert.equal(rows[1]?.date, undefined);
});

test('photo credit lines never leak into excerpts', () => {
  const card = toCard(
    entry(
      { title: 'Trip' },
      '![Hafen](/images/holiday/x/y.webp)\n\n<small>Foto: Daniela Kloth (GFDL, via Wikimedia Commons)</small>\n\n**Dozent:** Alexander Smirnov'
    ),
    '/holiday/x'
  );
  assert.equal(card.excerpt, 'Dozent: Alexander Smirnov');
});

test('hasAttachments reports attachment presence', () => {
  assert.equal(hasAttachments({}), false);
  assert.equal(hasAttachments({ attachments: [] }), false);
  assert.equal(
    hasAttachments({ attachments: [{ name: 'a.pdf', href: '/a.pdf' }] }),
    true
  );
  assert.equal(
    hasAttachments(
      toCard(
        entry({ title: 'Doc', attachments: ['/files/a.pdf'] }, 'Body'),
        undefined
      )
    ),
    true
  );
});
