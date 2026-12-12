# Content guide (agent-managed)

There is no CMS. All site content is Markdown files under `src/content/`.
The AI agent creates and edits these files directly. The binding schema is
`src/lib/schemas.ts` (zod) — if this guide and the schema disagree, the
schema wins. After any content change, run `bun run build`; it must pass.

## Collections

| Collection | Folder                 | Filename pattern       | Renders at        |
| ---------- | ---------------------- | ---------------------- | ----------------- |
| blog       | `src/content/blog/`    | `<slug>.md`            | `/blog/<slug>`    |
| holiday    | `src/content/holiday/` | `YYYY-MM-DD-<slug>.md` | `/holiday/<slug>` |
| file       | `src/content/file/`    | `<slug>.md`            | files section     |
| quiz       | `src/content/quiz/`    | `quiz-<n>.md`          | quiz section      |

Slugs: lowercase, words separated by `-`, unicode allowed, accents cleaned
(e.g. `reizung-bewertung-timmendorf`). Keep the holiday filename date and the
frontmatter date in sync — past mismatches (e.g. Lissabon) were content bugs,
not layout bugs.

## Frontmatter per collection

### blog

```yaml
---
title: Alexander gewinnt die Deutsche Paarmeisterschaft 2025
time: 2025-10-29
---
```

- `title`: string, required.
- `time`: date or datetime, required (`YYYY-MM-DD` preferred; full
  `YYYY-MM-DDTHH:mm:ss.SSSZ` also accepted). This is the date shown on the page.

### holiday

```yaml
---
title: 'Reizung in Timmendorf: 27. Februar bis 1. März 2026'
time: 2026-02-27
---
```

- Same fields as blog. `time` is the trip/seminar start date and the source of
  truth for badges and sorting — not the title text, not the filename.

### file

```yaml
---
title: Seminarunterlagen Reizung
date: 2026-02-27
description: Handout zum Seminar (optional)
attachments:
  - /downloads/reizung-handout.pdf
---
```

- `title`: string, required. `date`: `YYYY-MM-DD`, required.
- `title` becomes the download link, so describe the document.
- `description`: string, optional. `attachments`: list of URL paths, optional.
  Do not write the file type or size; the page reads them from the file.
- File entries are frontmatter-only; no body field.

### quiz

```yaml
---
title: Quiz vom 2026-06-01
date: 2026-06-01
choices:
  - choiceText: 1SA
    isCorrect: false
  - choiceText: 2♦
    isCorrect: true
explanation: '2♦ zeigt mind. 4er Karo und 11+ FL. ...'
---
```

- `title`: string, required (topic of the quiz, e.g. `Vierte Farbe Forcing`).
- `date`: `YYYY-MM-DD`, optional.
- `choices`: minimum 2 entries; at least one must have `isCorrect: true`
  (build fails otherwise: "Mindestens eine Antwort muss korrekt sein.").
- `explanation`: string, required. Quote it when it contains `:` or spans lines.

## Body formatting

- Language: German. Frontmatter keys stay English.
- The page title supplies `h1`. Start body headings at `##` and use `###` for
  sub-sections so the rendered heading hierarchy stays sequential.
- Card suits use unicode symbols directly: ♠ ♥ ♦ ♣. Bid tables are Markdown
  tables (`| Partner | Sie |`).
- Images: store under `public/images/<collection>/<slug>/` (`.webp` preferred,
  `.jpg` accepted), reference with absolute paths so they survive the build:
  `![Alt text](/images/holiday/2026-02-27-reizung-bewertung-timmendorf/timmendorfer_strand.jpg)`
- One image per paragraph break; images render full-width in page order.
- Photo credit (when required): a lone `<small>` line directly after the image, e.g. `<small>Foto: Name (Lizenz, via Quelle)</small>`. It renders as a tiny detached caption — never body copy, never a heading — and is excluded from auto-generated listing excerpts.
- Alt text: describe what is visible, differently for each image.
- Dates, times and prices follow DESIGN.md (`17. bis 21. Februar 2027`,
  `9:30 bis 10:00 Uhr`, `458 €`). Address readers as `Sie`.
- Tables: put a `###` heading directly above, no empty cells, one table per day
  for timetables. Right-align prices with `--:`. Emoji section markers (📅 📍 🎯) are established style in
  holiday posts — keep them consistent when adding new ones.

## Agent workflow

1. Add or edit the `.md` file(s), plus images under `public/images/`.
2. Run `bun run build` — must pass (schema violations fail here).
3. Verify the affected route returns 200 from the dev server
   (`http://localhost:3000`).
4. New files are read from `src/content/` by `src/lib/collections.ts` — no
   registry to update.

## Roadmap: schedule list (FullCalendar retired)

The FullCalendar/ICS calendar (`@fullcalendar/*`, `node-ical`, React,
`src/features/calendar/`) was removed. The schedule now lives on the plain
list page `src/app/kurse/page.tsx` (`/kurse`): entries live in
`src/features/calendar/schedule.ts`, each with an optional `href` to a detail
route under `src/app/kurse/<slug>/page.tsx`.
The page shows an empty state until dates arrive. List styling follows the
site's archive-row pattern (DESIGN.md) — no calendar widget, no client-side
framework.

## Agent notes

- Quiz/holiday/blog content is agent-managed Markdown — date mismatches
  between badges and titles (e.g. Lissabon) are content fixes, not layout
  bugs. Flag them; don't restyle around them.
