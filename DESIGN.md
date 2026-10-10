---
version: v2
name: Anthropic-design
description: Anthropic's web design system as observed on anthropic.com (Oct 2026) — warm editorial paper canvas, serif-led calm authority, safety-first voice, dark-slate 8px CTAs, word-stagger reveals and chapter-like light/dark rhythm. Replaces the Meta-commerce spec for the alex-bridge redesign.

colors:
  clay: '#d97757'
  accent: '#c6613f'
  slate-dark: '#141413'
  slate-medium: '#3d3d3a'
  slate-light: '#5e5d59'
  ivory-light: '#faf9f5'
  ivory-medium: '#f0eee6'
  ivory-dark: '#e8e6dc'
  cloud-light: '#d1cfc5'
  cloud-medium: '#b0aea5'
  cloud-dark: '#87867f'
  white: '#ffffff'
  olive: '#788c5d'
  oat: '#e3dacc'
  cactus: '#bcd1ca'
  sky: '#6a9bcc'
  heather: '#cbcadb'
  fig: '#c46686'
  coral: '#ebcece'
  manilla: '#ebdbbc'
  kraft: '#d4a27f'
  orchid: '#e5cada'
  poppy: '#de6262'
  peach: '#ebc9b7'
  pencil: '#f0ac54'
  matcha: '#ced6bf'
  mineral: '#629987'
  cloud-blue: '#c5d3e0'
  plum: '#827dbd'
  slate-faded-10: '#1414131a'
  slate-faded-20: '#14141333'
  ivory-faded-10: '#faf9f51a'
  ivory-faded-20: '#faf9f533'
  transparent: 'transparent'

typography:
  display-xxl:
    fontFamily: Inter, Arial, sans-serif
    fontSize: clamp(3rem, 2.39rem + 2.61vw, 5rem)
    fontWeight: 700
    lineHeight: 1.1
  display-xl:
    fontFamily: Inter, Arial, sans-serif
    fontSize: clamp(2.5rem, 2.04rem + 1.96vw, 4rem)
    fontWeight: 700
    lineHeight: 1.1
  display-l:
    fontFamily: Inter, Arial, sans-serif
    fontSize: clamp(2rem, 1.69rem + 1.31vw, 3rem)
    fontWeight: 700
    lineHeight: 1.1
  display-m:
    fontFamily: Inter, Arial, sans-serif
    fontSize: clamp(1.75rem, 1.67rem + 0.33vw, 2rem)
    fontWeight: 600
    lineHeight: 1.2
  display-s:
    fontFamily: Inter, Arial, sans-serif
    fontSize: clamp(1.25rem, 1.17rem + 0.33vw, 1.5rem)
    fontWeight: 600
    lineHeight: 1.3
  display-xs:
    fontFamily: Inter, Arial, sans-serif
    fontSize: 1.25rem
    fontWeight: 700
    lineHeight: 1.3
  display-xxxl:
    fontFamily: Inter, Arial, sans-serif
    fontSize: clamp(3.5rem, 2.78rem + 3.6vw, 6rem)
    fontWeight: 700
    lineHeight: 1.05
  paragraph-l:
    fontFamily: Source Serif 4, Georgia, serif
    fontSize: clamp(1.375rem, 1.34rem + 0.16vw, 1.5rem)
    fontWeight: 400
    lineHeight: 1.4
  paragraph-m:
    fontFamily: Source Serif 4, Georgia, serif
    fontSize: clamp(1.125rem, 1.09rem + 0.16vw, 1.25rem)
    fontWeight: 400
    lineHeight: 1.4
  paragraph-s:
    fontFamily: Source Serif 4, Georgia, serif
    fontSize: clamp(1.0625rem, 1.02rem + 0.16vw, 1.125rem)
    fontWeight: 400
    lineHeight: 1.4
  paragraph-xs:
    fontFamily: Source Serif 4, Georgia, serif
    fontSize: 1rem
    fontWeight: 400
    lineHeight: 1.4
  detail-xl:
    fontFamily: Inter, Arial, sans-serif
    fontSize: 1.5rem
    fontWeight: 500
    lineHeight: 1.4
  detail-l:
    fontFamily: Inter, Arial, sans-serif
    fontSize: 1.125rem
    fontWeight: 500
    lineHeight: 1.4
  detail-m:
    fontFamily: Inter, Arial, sans-serif
    fontSize: 1rem
    fontWeight: 500
    lineHeight: 1.4
  detail-s:
    fontFamily: Inter, Arial, sans-serif
    fontSize: 0.875rem
    fontWeight: 500
    lineHeight: 1.3
  detail-xs:
    fontFamily: Inter, Arial, sans-serif
    fontSize: clamp(0.6875rem, 0.67rem + 0.08vw, 0.75rem)
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: 0.08em
  mono:
    fontFamily: Anthropic Mono, JetBrains Mono, monospace
    fontSize: 0.875rem
    fontWeight: 400
    lineHeight: 1.6

rounded:
  small: 4px
  main: 8px
  large: 16px
  round: 100vw

spacing:
  section-none: 0rem
  section-xs: 2rem
  section-sm: 4rem
  section-md: 6rem
  section-main: 10rem
  section-lg: 14rem
  section-xl: 16rem
  section-gap: clamp(3.5rem, 2.73rem + 3.27vw, 6rem)
  section-gap-small: clamp(2.5rem, 2.04rem + 1.96vw, 4rem)
  page-top-gap: clamp(5.5rem, 4.12rem + 5.88vw, 10rem)
  page-top: 12rem
  container: 89.5rem
  container-small: calc((var(--grid-col-1) + var(--space-6)) * 8 - var(--space-6))
  grid-gutter: 2rem
  grid-col-1: calc((min(89.5rem, 100vw) - var(--site-margin) * 2 - var(--grid-gutter) * 11) / 12)
  gutter: 2rem
  site-margin: clamp(2rem, 1.08rem + 3.92vw, 5rem)
  space-1: 0.25rem
  space-2: 0.5rem
  space-3: 0.75rem
  space-4: 1rem
  space-5: 1.5rem
  space-6: 2rem
  space-7: 2.5rem
  space-8: 3rem
  space-9: 4rem
  space-10: 5rem
  space-11: 6rem
  space-12: 10rem
  gap-xs: 0.5rem
  gap-s: 1rem
  gap-m: 1.5rem
  gap-l: 3rem
  gap-xl: 4rem
  border-width: 0.0625rem
  focus-width: 0.125rem
  focus-offset-outer: 0.25rem
  focus-offset-inner: -0.125rem

components:
  button-primary:
    backgroundColor: '{colors.slate-dark}'
    textColor: '{colors.ivory-light}'
    typography: '{typography.paragraph-s}'
    rounded: '{rounded.main}'
    padding: '0.875rem 1.5rem'
  button-primary-hover:
    backgroundColor: '{colors.slate-medium}'
    textColor: '{colors.ivory-light}'
  button-coral:
    backgroundColor: '{colors.clay}'
    textColor: '{colors.ivory-light}'
    typography: '{typography.paragraph-s}'
    rounded: '{rounded.main}'
    padding: '0.875rem 1.5rem'
  button-sand:
    backgroundColor: '{colors.ivory-dark}'
    textColor: '{colors.slate-medium}'
    typography: '{typography.paragraph-s}'
    rounded: '{rounded.main}'
    padding: '0.875rem 1.5rem'
  button-tertiary:
    backgroundColor: '{colors.transparent}'
    textColor: '{colors.slate-dark}'
    typography: '{typography.detail-m}'
    rounded: '{rounded.main}'
    padding: '0.5rem 1rem'
    border: '1px solid {colors.slate-faded-10}'
  card-standard:
    backgroundColor: '{colors.oat}'
    rounded: '{rounded.large}'
    padding: '2rem'
    border: '1px solid transparent'
    shadow: 'none'
  card-elevated:
    backgroundColor: '{colors.oat}'
    rounded: '{rounded.large}'
    padding: '2rem'
    border: '1px solid transparent'
    shadow: 'none'
  card-dark:
    backgroundColor: '{colors.slate-dark}'
    textColor: '{colors.ivory-light}'
    rounded: '{rounded.large}'
    padding: '2rem'
    border: '1px solid {colors.slate-medium}'
  card-faded:
    backgroundColor: '{colors.slate-faded-10}'
    textColor: '{colors.slate-dark}'
    rounded: '{rounded.large}'
    padding: '2rem'
    border: '1px solid transparent'
    shadow: 'none'
  chip:
    backgroundColor: 'transparent'
    textColor: '{colors.slate-dark}'
    typography: '{typography.detail-m}'
    rounded: '{rounded.round}'
    padding: '0.125rem 1rem'
    border: '1px solid {colors.slate-dark}'
  chip-tab:
    backgroundColor: '{colors.ivory-light}'
    textColor: '{colors.slate-dark}'
    typography: '{typography.detail-m}'
    rounded: '{rounded.round}'
    padding: '0.125rem 1rem'
    border: '1px solid {colors.slate-dark}'
  terminal:
    backgroundColor: '{colors.slate-dark}'
    textColor: '{colors.cloud-medium}'
    typography: '{typography.mono}'
    rounded: '{rounded.main}'
    header: '{colors.slate-medium}'
    cta: '{colors.cloud-medium}'
  modal:
    backgroundColor: '{colors.ivory-light}'
    shadow: 'fadein 400ms ease-out'
    backdrop: '{colors.slate-dark} at 80%'
  slider-dots:
    backgroundColor: '{colors.cloud-light}'
    activeColor: '{colors.slate-light}'
    size: '12px'
  video-player:
    backgroundColor: '#000000'
    rounded: '{rounded.large}'
  rotating-text:
    duration: '500ms'
    easing: 'cubic-bezier(0.16, 1, 0.3, 1)'
    travel: '16px'
  text-input:
    backgroundColor: '{colors.ivory-light}'
    textColor: '{colors.slate-dark}'
    typography: '{typography.paragraph-s}'
    rounded: '{rounded.main}'
    padding: '0.875rem 1rem'
    border: '1px solid {colors.ivory-dark}'
  badge-mono:
    backgroundColor: 'transparent'
    textColor: '{colors.slate-light}'
    typography: '{typography.mono}'
    rounded: '{rounded.small}'
    padding: '0.25rem 0.5rem'
    border: '1px solid {colors.cloud-light}'
  announcement-banner:
    backgroundColor: '{colors.slate-dark}'
    textColor: '{colors.ivory-light}'
    typography: '{typography.detail-xs}'
    padding: '0.75rem 2rem'
  cta-room:
    backgroundColor: 'transparent (paper section, never footer-dark)'
    textColor: '{colors.slate-dark}'
    typography: '{typography.display-l}'
    rounded: 'none (full-bleed breakout, radius 0)'
    padding: '{spacing.section-gap} {spacing.site-margin}'
    border: 'none'
  archive-row:
    backgroundColor: 'transparent'
    textColor: '{colors.slate-dark}'
    typography: '{typography.paragraph-s}'
    padding: '1.5rem 0.5rem'
    border: '1px solid {colors.ivory-medium}'
  hero-editorial:
    backgroundColor: '{colors.ivory-light}'
    textColor: '{colors.slate-dark}'
    typography: '{typography.display-xxl}'
    padding: '{spacing.page-top} {spacing.site-margin} {spacing.section-main}'
  footer-region:
    backgroundColor: '{colors.slate-dark}'
    textColor: '{colors.ivory-light}'
    typography: '{typography.paragraph-s}'
    padding: 'clamp(4rem, 8vw, 6rem) {spacing.site-margin} {spacing.space-10}'
    border: 'none (one ivory-faded-10 hairline above the legal row)'
---

## Overview

Anthropic.com reads as a calm research institution that happens to ship products — the inverse of a hardware merchandiser. The homepage hero (H1: "AI research and products that put safety at the frontier", sub: "AI will have a vast impact on the world. Anthropic is a public benefit corporation...") sets the voice: institutional, safety-first, zero hype verbs. Every page follows the same editorial rhythm: ivory paper canvas, serif display type at fluid clamp sizes, one dark-slate CTA, calm medium-gap section rhythm (56–96px fluid), and a dark footer anchoring the page — closers stay on paper and never borrow the footer dark.

The signature interaction is the word-stagger hero reveal: headline words start at opacity 0 / translateY(24px) and ease up over 800ms with cubic-bezier(0.16, 1, 0.3, 1), each word delayed by a per-word stagger variable. Below that, pages breathe on ivory paper with oat cards, then land on the dark footer. No gradients, no glow, no glass — depth comes from paper-tone layering and one whisper-soft shadow.

Key characteristics:

- Warm paper canvas (ivory-light #faf9f5 page, ivory-medium #f0eee6 borders, ivory-dark #e8e6dc sand surfaces) — never pure-white page backgrounds
- Sans-led display hierarchy: Inter for every headline at 700 (page/section) or 600 (cards); Source Serif 4 body at 400/1.4; Inter/mono for UI and labels
- Single dark CTA: slate-dark #141413 8px button with ivory text; clay #d97757 / accent #c6613f reserved for rare brand moments
- Pastel illustration palette (cactus, heather, peach, plum, mineral, manilla) used ONLY inside artwork — never as UI chrome
- Motion restraint: 800ms word reveals, 400ms fades/menus, 200ms dropdowns, one 48s marquee; everything disabled under prefers-reduced-motion
- Chapter rhythm: light sections breathe at 10rem gaps; dark slate chapters run full-bleed to reset attention

## How to Read This Spec

- **Binding** rules use must / never and are normative (tokens, rhythm, card type contrast, motion values, the Don't list). Follow them verbatim.
- **Observed** values are anthropic.com measurements given for context (headline copy, link counts, dropdown size). They prove the pattern; they are not requirements. Mirror at your scale — e.g. the footer rule is "4–5 titled groups with real routes", not "9 groups × 92 links".
- Token references (`{colors.slate-dark}`, `{typography.display-s}`) resolve to the portable `:root` block in the Starter Kit below. The live implementation of this project is `src/styles/global.css`.

## Starter Kit

Drop this into any new project to get the system running, then work through the Iteration Guide.

### Portable tokens

```css
:root {
  /* Canvas + ink */
  --page: #faf9f5; /* page background, never pure white */
  --surface-raised: #ffffff; /* elevated cards on paper, sparingly */
  --surface-sand: #e8e6dc; /* secondary fills, sand buttons */
  --ink: #141413; /* headlines, body ink, dark rooms */
  --body-ink: #5e5d59; /* secondary copy */
  --muted-ink: #87867f; /* tertiary / metadata */
  --line: #d1cfc5; /* hairlines and dividers */
  --card-fill: #e3dacc; /* ALL cards */

  /* Brand — rare accents only, never body/buttons */
  --clay: #d97757;
  --clay-deep: #c6613f;

  /* Type */
  --font-display:
    'Inter', system-ui, -apple-system, 'Segoe UI', Arial, sans-serif;
  --font-serif: 'Source Serif 4', Georgia, serif;
  --font-mono: 'JetBrains Mono', ui-monospace, Menlo, monospace;

  /* Rhythm */
  --site-margin: clamp(2rem, 1.08rem + 3.92vw, 5rem);
  --section-gap: clamp(3.5rem, 2.73rem + 3.27vw, 6rem);
  --section-gap-small: clamp(2.5rem, 2.04rem + 1.96vw, 4rem);
  --page-top-gap: clamp(5.5rem, 4.12rem + 5.88vw, 10rem);
  --container: 89.5rem;
  --grid-gutter: 2rem;

  /* Shape + motion */
  --radius-btn: 8px;
  --radius-card: 16px;
  --radius-pill: 100vw;
  --ease-reveal: cubic-bezier(0.16, 1, 0.3, 1);
  --ease-ui: cubic-bezier(0.165, 0.84, 0.44, 1);
}
```

### Page scaffold

Every page follows this skeleton. One fluid gutter (`--site-margin`, max `--container`) everywhere; marketing sections land one `--section-gap` apart; every marketing page ends in a `cta-room`, never in whitespace.

```html
<body>
  <header class="site-nav">
    <a class="site-wordmark" href="/">Wordmark</a>
    <nav aria-label="Primary"><!-- sections, no mega-menu required --></nav>
    <a class="button button--primary" href="/start">Primary CTA</a>
  </header>
  <main>
    <section class="hero">
      <h1>One calm claim.</h1>
      <p class="lede">One sentence of institutional fact.</p>
    </section>
    <section>
      <h2>Section title</h2>
      <div class="card-grid"><!-- canonical cards --></div>
    </section>
    <section class="cta-room">
      <!-- page closer: normal paper section, never footer-dark -->
    </section>
  </main>
  <footer class="site-footer">
    <!-- 4–5 titled groups, then legal row -->
  </footer>
</body>
```

### Canonical card

Plain oat surface, NO icon, NO nested boxes. Title Inter 600 at 20–24px; body serif at ≥18px/1.4, one step below the title. Padding 2rem, radius 16px, no shadow. Equal heights come from the grid (`align-items: stretch`), not fixed heights.

```html
<article class="card">
  <h3>Card title as noun phrase</h3>
  <p>One to two serif sentences. Never micro type, never a third sentence.</p>
</article>
```

Announcement variant (the reference "Latest releases" pattern): same card, plus hairline meta rows and a bottom-anchored dark button. Rows are top-only 1px dividers; label mono uppercase 12–14px left, value sans right, links underlined. The card is `display: flex; flex-direction: column` and the meta block takes `margin-top: auto` so buttons align across uneven copy.

```html
<article class="card">
  <h3>Introducing …</h3>
  <p>Serif lede, one to two sentences.</p>
  <dl class="card__meta">
    <div>
      <dt>Date</dt>
      <dd>October 7, 2026</dd>
    </div>
    <div>
      <dt>Category</dt>
      <dd>Announcements</dd>
    </div>
    <div>
      <dt>Details</dt>
      <dd><a href="…">Product</a></dd>
    </div>
  </dl>
  <a class="button button--primary" href="…">Read announcement →</a>
</article>
```

### Archive row

Density signals archive: rows, never cards. Row padding 1.25rem 0, top-only 1px hairlines (last row also gets the bottom line). Date in mono 14px muted; title sans 20px/600, underline on hover only. Series entries share a plain mono uppercase kicker above the title — no badges, no fills.

```html
<ul class="entry-list">
  <li>
    <time datetime="2026-10-12">Monday, October 12, 2026</time>
    <div class="entry-item">
      <p class="entry-kicker">Series · Part 1 of 4</p>
      <a href="/…">Entry title</a>
    </div>
  </li>
</ul>
```

### CTA room (page closer)

A normal paper section, centered: `margin-inline: calc(50% - 50vw)`, border 0, radius 0, padding one `section-gap` top/bottom. Display-l headline in ink (one calm claim, no kicker), one-sentence serif lede in body-ink, then a dark primary button plus a quiet ink underline link. It must NEVER use the footer dark — the closer reads as paper, the footer as slate.

```html
<section class="cta-room">
  <h2>One calm claim.</h2>
  <p class="cta-room__text">One-sentence serif lede.</p>
  <div class="cta-room__actions">
    <a class="button button--primary" href="…">Primary action</a>
    <a class="cta-room__quiet" href="…">Secondary link</a>
  </div>
</section>
```

### Making new artwork

Pastels stay inside artwork, but new artwork still has rules:

1. Flat geometric shapes on warm paper (ivory/oat ground) — squares, arcs, lines; ink outlines allowed.
2. Palette limited to the illustration pastels (cactus, heather, peach, plum, mineral, manilla, olive, orchid, poppy, pencil, matcha, cloud-blue, sky, fig, coral, kraft) plus ink on paper.
3. No gradients, glow, glass-blur, or shadows inside the art.
4. Art lives in 16px media frames or full-bleed cards — never as button, nav, footer, or badge chrome.
5. Keep text out of the artwork; any lettering is display-scale and decorative.
6. Never promote an art color to UI chrome (buttons, borders, badges).

## Colors

> Source pages: anthropic.com/ (homepage, Webflow), /claude (product), /research, /news, /company (Next.js). Swatch hexes extracted from ant-brand.shared CSS; page-level tokens observed inline Oct 2026.

### Brand & Accent

- Clay ({colors.clay}): announcement accents, rare brand highlights, illustration lead. The warmest chromatic signal on the site.
- Brand accent ({colors.accent}): deeper burnt-orange for pressed/hover states of clay elements.
- Coral ({colors.coral}) / Peach ({colors.peach}) / Kraft ({colors.kraft}): illustration-only tints. Never body text, never buttons.

### Surface

- Ivory light ({colors.ivory-light}): page background for all content pages, and light-theme token. The emotional foundation.
- Home hero ground (#f0eee6): ONLY the homepage (body.home overrides --page) — the marketing canvas. Every other page stays ivory-light.
- Ivory medium ({colors.ivory-medium}): secondary fills and soft wells. Borders/hairlines render as 10%-slate translucent ({colors.slate-dark} at 10%, ≈#e5e4dc on ivory) — slightly deeper than ivory-medium so dividers read on paper.
- Ivory dark ({colors.ivory-dark}): sand button surfaces, prominent wells, secondary fills.
- White ({colors.white}): elevated cards and media frames on top of ivory — used sparingly so the paper tone stays dominant.

### Text

- Slate dark ({colors.slate-dark}): primary headline/body ink and dark-theme surface. Warm near-black, never #000.
- Slate medium ({colors.slate-medium}): primary-button hover fill; emphasized secondary text on light.
- Slate light ({colors.slate-light}): secondary body copy.
- Cloud dark ({colors.cloud-dark}, #87867f observed 3x): tertiary/metadata text.
- Cloud medium ({colors.cloud-medium}, #b0aea5 observed 3–6x across pages): footnotes, footer links, dark-surface secondary text.
- Cloud light ({colors.cloud-light}): ring/border accents on interactive states.

### Translucent theme tokens

- Slate faded 10 ({colors.slate-faded-10}, #141413 at 10%): light-theme hairline borders, `card-faded` fills, link-hover washes.
- Slate faded 20 ({colors.slate-faded-20}, #141413 at 20%): stronger hover borders, card-faded hover states.
- Ivory faded 10/20 ({colors.ivory-faded-10} / {colors.ivory-faded-20}): the same pair for dark rooms — dark-theme borders and faded cards on slate.
- Transparent ({colors.transparent}): tertiary buttons, `badge-mono`, ghost chips — surfaces that separate by border alone.

### Dark theme

- Background {colors.slate-dark}, text {colors.ivory-light}, borders {colors.slate-medium}, secondary text {colors.cloud-medium}. Dark chapters are full-bleed sections, not cards — the whole room goes dark, then returns to paper.
- The site always opens in the light ivory theme, like anthropic.com, regardless of OS setting. Dark is strictly opt-in via the header toggle and persists in localStorage — never auto-applied.

### Illustration-only pastels

Olive, oat, cactus, sky, heather, fig, manilla, orchid, poppy, pencil, matcha, mineral, cloud-blue, plum — these appear 8–17x each inside the Claude product artwork (squares-on-the-line launch art, model cards) and NEVER as text, borders, or buttons. Treat them as picture content.

## Typography

### Font Family

Inter for ALL display roles — verified on the reference: the homepage H1 (`u-display-xl`) and every `u-display-*` class resolve to the grotesque sans at weight 700 (xxl/xl/l) or 600 (m/s). Source Serif 4 (Georgia fallback) carries ALL body copy at 400 with 1.4 line-height. Inter also serves UI (buttons, nav, inputs); JetBrains Mono serves data labels (facts strips, row meta), badges, and code. A serif-display utility exists on the reference but headlines never use it — serif display is the exception, not the rule.

### Hierarchy

| Token                       | Size (fluid)                          | Weight | Line Height | Use                                                                        |
| --------------------------- | ------------------------------------- | ------ | ----------- | -------------------------------------------------------------------------- |
| `{typography.display-xxl}`  | clamp(3rem → 5rem / 48–80px)          | 700    | 1.1         | Homepage hero H1                                                           |
| `{typography.display-xl}`   | clamp(2.5rem → 4rem / 40–64px)        | 700    | 1.1         | Product hero openers                                                       |
| `{typography.display-l}`    | clamp(2rem → 3rem / 32–48px)          | 700    | 1.1         | Dark-room / featured openers — NOT light-section titles                    |
| `{typography.display-m}`    | clamp(1.75rem → 2rem / 28–32px)       | 600    | 1.2         | Secondary tier (large feature names) — NOT card titles                     |
| `{typography.display-s}`    | clamp(1.25rem → 1.5rem / 20–24px)     | 600    | 1.3         | Section openers AND card titles (homepage: "Latest releases", model cards) |
| `{typography.display-xs}`   | 1.25rem / 20px (fixed)                | 700    | 1.3         | Small bold titles, tab labels                                              |
| `{typography.display-xxxl}` | clamp(3.5rem → 6rem / 56–96px)        | 700    | 1.05        | Rare oversized moments (campaign openers)                                  |
| `{typography.paragraph-l}`  | clamp(1.375rem → 1.5rem / 22–24px)    | 400    | 1.4         | Hero sub / lede (serif)                                                    |
| `{typography.paragraph-m}`  | clamp(1.125rem → 1.25rem / 18–20px)   | 400    | 1.4         | Intro paragraphs (serif)                                                   |
| `{typography.paragraph-s}`  | clamp(1.0625rem → 1.125rem / 17–18px) | 400    | 1.4         | Standard body, article text (serif) — 17px floor                           |
| `{typography.paragraph-xs}` | 1rem / 16px (fixed)                   | 400    | 1.4         | Compact serif (captions, dense lists)                                      |
| `{typography.detail-xl}`    | 1.5rem / 24px (fixed)                 | 500    | 1.4         | Large UI labels (sans, no uppercase)                                       |
| `{typography.detail-l}`     | 1.125rem / 18px (fixed)               | 500    | 1.4         | UI labels, dropdown group titles (sans, no uppercase)                      |
| `{typography.detail-m}`     | 1rem / 16px (fixed)                   | 500    | 1.4         | Chips, tertiary buttons, list meta (sans, no uppercase)                    |
| `{typography.detail-s}`     | 0.875rem / 14px (fixed)               | 500    | 1.3         | Nav group labels ("Initiatives", "Company"), terminal UI                   |
| `{typography.detail-xs}`    | clamp(11–12px), 500, +0.08em          | 500    | 1.4         | Eyebrows, footer group titles, banner text (uppercase, mono or sans)       |
| `{typography.mono}`         | 14px                                  | 400    | 1.6         | Code, kickers, timestamps                                                  |

### Principles

- Sans for voice, serif for reading: bold/semi-bold Inter headlines carry the institutional claim; regular Source Serif 4 body carries the explanation. Never the reverse.
- Serif never outranks sans (binding): within any block, serif text (lede, body) must be SMALLER than the sans title it follows — normally one step below (sans title display-s 20–24px → serif body paragraph-m 18–20px). A serif line larger than its own sans title is a type bug, no exceptions.
- Section titles are sans only — NO mono kicker above a title, anywhere (no eyebrows on sections, cards, or the CTA closer). Mono survives ONLY as data labels: facts/nutrition strips (Format, Termine, Kosten…), archive-row dates/kickers, badges. Titles introduce; mono labels data.
- Two headline weights only: 700 for xxl/xl/l page and dark-room anchors, 600 for s-level section/card titles and headline-4/5/6 news roles.
- Homepage title discipline (measured): section openers AND card titles are both display-s (20–24px/600/1.3) — never display-l/m on light pages. display-l/m survive only for featured moments and closers.
- News/article headline scale (measured Next.js tokens, desktop): headline-1 52px/700/1.1 (page H1) · headline-4 32px/600/1.2 (featured + list-section titles) · headline-5 25px/600/1.2 (article section heads) · headline-6 19px/600 (grid/row/related card titles).
- Body is always serif 400 at 1.4 — tighter than dashboard norms, closer to print. UI chrome (buttons, nav, inputs, badges) stays sans/mono.
- Uppercase micro-labels carry the tracking (0.08em); headlines carry none (0em token).
- Fluid clamp() on every display/paragraph token — type scales continuously, not in breakpoint jumps.
- Headlines use `text-wrap: balance`; paragraphs use `text-wrap: pretty` — both measured on the reference classes.
- Senior-friendly type scaling: header A−/A+ control sets the root font-size (87.5 / 100 / 112.5 / 125%, default 100%, persists in localStorage). All rem-based type (headings, Tailwind text, body copy) scales with it; px micro-chrome (nav, badges, facts labels) stays fixed. Below 1024px the control moves into the menu drawer as a labeled row to keep the top bar compact.

## Layout

### Spacing System

- Base 8px vocabulary present but section rhythm dominates: xs 2rem · sm 4rem · md 6rem · main 10rem · lg 14rem · page-top 12rem. Homepage marketing blocks separate at the medium gap ({spacing.section-gap}); campaign moments use main/lg spacers.
- Homepage rhythm (measured spacer sequence): page-top gap {spacing.page-top-gap} (88→160px fluid) between nav and hero · small gap {spacing.section-gap-small} (40→64px) between hero copy and media · medium gap {spacing.section-gap} (56→96px fluid) between ALL marketing blocks. Sections carry HALF the medium gap top/bottom (no fixed 10rem section padding), so stacked sections land exactly one medium gap apart at every viewport — the fluid token replaces all fixed responsive section paddings.
- Section-heading bottom margin is 2rem (u-mb-6), never 48px.
- Section headings are ALWAYS left-aligned (like the reference "Latest releases") — never centered; the heading block sits at margin `0 0 2rem` with `text-align: left`.
- Fine-grain space scale (measured `space--1…12`): 0.25 · 0.5 · 0.75 · 1 · 1.5 · 2 · 2.5 · 3 · 4 · 5 · 6 · 10rem. Use for gaps, padding, and component internals — section tokens stay for section rhythm only.
- Gap scale: xs 0.5rem · s 1rem · m 1.5rem · l 3rem · xl 4rem (maps to space 2/4/5/8/9). Grid and flex gaps use these, never ad-hoc values.
- Page gutters are fluid: site-margin clamp(2rem → 5rem) — 2rem on mobile, up to 5rem on wide viewports. The container is max-width minus twice the site margin.
- Single-sided rhythm (binding): a block boundary is owned by EXACTLY one side — never padding-bottom on block A plus padding/margin-top on block B. - Single-sided rhythm (binding): a block boundary is owned by EXACTLY one side — never padding-bottom on block A plus padding/margin-top on block B. Full-bleed closers (`cta-room`) take only their top margin; the trailing section padding stays, so a paper band separates the light closer from the dark footer; list headings take no top padding (the preceding block owns the space); trailing blocks take no bottom padding when last; prose trims first/last-child margins (reference `u-margin-trim`). If a gap looks doubled, one side owns it — delete the other.
- Border width is always 1px (.0625rem token) — see Elevation.
- Focus geometry: 2px width (0.125rem), 4px outer offset (0.25rem), −2px inner offset (−0.125rem) for Banner-close-style inner rings.
- Card padding 2rem ({spacing.space-6}); card-grid gaps run at the full column gutter ({spacing.grid-gutter}); page gutters use the fluid {spacing.site-margin}, never a fixed 2rem. The homepage hero pads page-top-gap above and half the medium gap below (measured main spacer after nav) — page-top (12rem) spacing is not used there.
- Global section-padding trap: global.css applies `py-12 md:py-20` to EVERY bare `<section>`. Article/detail pages must reset it (`padding-block: 0`) and own their rhythm — otherwise section gaps render as 6–10rem voids. Section-spacing bugs on article pages are guilty of this rule until proven otherwise.

### Grid & Container

- Max container {spacing.container} = 89.5rem (1432px), centered; page gutters are the fluid {spacing.site-margin} (clamp 2rem → 5rem, 2rem floor on mobile). Every top-level bar (banner, nav, hero, section, footer, CTA room) uses the same math — content width = min(89.5rem, 100vw) − 2 × site-margin — so all content edges align vertically down the page. Content pages must not stack gutters: the outer main carries none, the inner wrapper carries the fluid margin once.
- Page template (binding): ONE outer gutter everywhere — home sections, the Layout inner wrapper, footer innards, banner/nav/hero all pad with {spacing.site-margin} and cap at {spacing.container}. No page invents its own side padding. Content max-widths vary by page type (full container for marketing grids/cards, narrow for prose), but the gutter never varies.
- About pattern: the oat card nests INSIDE a plain `home-section` (paper + gutters), so its edges land exactly on the hero-media and benefit-grid edges. A card is never the section box itself.
- 12-column grid: column gutter {spacing.space-6} (2rem); card grids (benefits, news, related) gap at the full column gutter, never at ad-hoc values. Small container for prose/research pages = 8 columns + 7 gutters of that grid (`{spacing.container-small}` formula token); below 992px it collapses to full container width, like the reference.
- 12-column grid with named column spans; feature rows span asymmetric (media spans 9, text spans 6).
- Hero: two-column editorial grid (measured homepage, Oct 2026) — display-xl title (Inter 700, 40–64px fluid, ink, balance) in a 7-col left cell, paragraph-l serif lede (22–24px, ink, 40ch) in a 5-col right cell, bottom-aligned; page-top gap above, half medium gap below; wide media card a small gap (40–64px) below the copy. No eyebrow, no buttons in the hero. Headline keywords may be underlined links (reference links "research" and "products" inside the H1).
- The dark footer is the single full-width dark element; closers stay on paper above it.

### Whitespace Philosophy

Whitespace is chapter pacing, not product padding. Light sections breathe at one medium gap ({spacing.section-gap}, 56–96px fluid); the eye rests; then the dark footer anchors the page. Inside cards, padding stays modest (2rem) so the SECTION air — not card chrome — carries the luxury. Research/news list pages run tighter (2–4rem row gaps) because density signals archive, not marketing.

## Elevation & Depth

| Level         | Treatment                                           | Use                                                      |
| ------------- | --------------------------------------------------- | -------------------------------------------------------- |
| 0 (paper)     | No shadow, no border                                | Page canvas, inline text                                 |
| 1 (contained) | 1px solid ivory-medium #f0eee6                      | Standard cards, dividers, footer top border              |
| 2 (ring)      | 0 0 0 1px cloud-light on interactive states         | Button/card hover-focus halos                            |
| 3 (flat oat)  | Oat #e3dacc fill, 1px transparent border, no shadow | ALL cards: content, benefit, about, quiz option/feedback |
| 4 (faded)     | Slate-faded-10 fill (ivory-faded-10 in dark rooms)  | `card-faded`: translucent cards, link-hover washes       |

- Border width is always 1px (.0625rem `{spacing.border-width}` token). No 2px outlines anywhere.
- Radius: small 4px (badges, tags) · main 8px (buttons, inputs, cards) · large 16px (featured cards, media) · round 100vw (pills, icon circles). Buttons are 8px — NOT full pills. This is the sharpest break from Meta: Anthropic buttons are softly squared, pills are reserved for tiny badges/tabs.
- Decorative depth comes from chapter alternation (ivory → oat card → dark footer) and pastel artwork, never from stacked shadows.

## Shapes

### Border Radius Scale

| Token             | Value | Use                                               |
| ----------------- | ----- | ------------------------------------------------- |
| `{rounded.small}` | 4px   | Badges, mono kickers, tiny tags                   |
| `{rounded.main}`  | 8px   | Buttons, inputs, standard cards (dominant radius) |
| `{rounded.large}` | 16px  | Featured cards, video/media frames                |
| `{rounded.round}` | 100vw | Circular icon buttons, marquee pills, avatar dots |

### Media Geometry

- Hero/product media sits in large (16px) frames, often full-container-width below the copy — not beside it.
- Research/news thumbnails are small rectangles; no circles except utility icons.
- Launch art runs full-bleed inside cards whose height derives from section spacing (section-large × 2 + 12.5rem; mobile min(36rem, 150vw)).

## Components

### Buttons

- **`button-primary`** — dark slate 8px button, ivory text, 16–18px/500 text, padding ~14px 24px. Hover → slate-medium. The ONLY marketing CTA on most pages ("Try Claude", "Download app"). No arrow icon, no uppercase.
- Implementation is shadcn: `src/components/ui/button.tsx` (`buttonVariants` + Base UI, themed via `--primary`/`--primary-active`/`--secondary`/`--ring`). Links render as semantic `<a class={buttonVariants(...)}>` (zero JS); real buttons render shadcn `<Button>`. Variant map: primary→`default`, outline→`outline` + ink-border override, sand→`default` + ivory-fill override, sizes sm→`sm` / md→`default` / lg→`lg`. Overrides MUST wrap in `cn()`: `cn(buttonVariants({...}), '...')` — never `className` inside the `buttonVariants()` call, because CVA concatenates without dedupe and conflicting theme utilities beat arbitrary values in the cascade (rendered invisible buttons once). No custom Astro button primitive remains.
- **`button-coral`** — clay fill for rare launch moments (Haiku 5.5 hero accents). Same geometry as primary.
- **`button-sand`** — ivory-dark fill, slate text for secondary actions on paper ("Contact sales", "Read research").
- **`button-tertiary`** — transparent fill, theme-ink text at detail-m, 1px slate-faded-10 border that deepens to ink on hover. The quiet outline action (filters, tab-adjacent links).
- **`chip` / `chip-tab`** — 100vw pill, detail-m ink text, 1px slate-dark border, padding 0.125rem 1rem, inline-flex. Tabs rest on the theme background and go active with the border color; hover only re-tints the border.
- Icon circles are 100vw round, 40–48px, 1px border — never filled dark except in nav hamburger.

### Cards & Containers

- **`card-standard`** — oat #e3dacc card (verified `u-bg-oat` swatch on anthropic.com, Oct 2026), large 16px radius, 1px transparent border, NO shadow, 2rem padding. Applies to EVERY card on the site: content cards, home benefits, home about chapter (nested card inside a plain section so its edges match hero media and benefit grids — a card is never the section box; same section box as every `home-section` — grid children carry `min-width: 0` so German compounds can never push it wider than its siblings; copy capped at the 640px reference text measure, compact portrait-led 0.7fr / 1.3fr grid with the portrait capped at 400px and card padding at clamp(32px, 4vw, 56px) so the chapter never dominates the viewport; the serif lede runs paragraph-m (18–20px), one step below the sans title per the serif-never-outranks-sans rule), quiz options + feedback panels. The shell is shadcn `src/components/ui/card.tsx` (`Card`/`CardContent`, themed via `--card`/`--card-foreground`/`--card-spacing`) — no custom Astro card primitive remains; feature compositions (trip cards, error panels) compose shadcn primitives with the same inner markup. Home benefit cards carry NO icon and NO nested boxes — plain oat surface, Inter 600 title + serif body only, like the reference "Latest releases" cards. Lists inside cards (e.g. home offerings) use the archive-row pattern — bullet-free rows separated by top-only 1px rgba(20,20,19,0.16) hairlines, never nested boxes, never inline icons.
- **`card-elevated`** — retired as a separate treatment: identical flat oat treatment. Elevation on anthropic.com comes from paper-tone layering, never from shadows (shadows exist only on dropdowns/tooltips).
- **`card-dark`** — slate-dark room card inside light pages for code/terminal moments (mono type).
- **`card-faded`** — slate-faded-10 fill (ivory-faded-10 in dark rooms), same large radius and 2rem padding as standard cards. Translucent picks up the paper behind it; hover deepens toward slate-faded-20.
- **`terminal`** — dark-room code moment: slate-medium 44px header (traffic dots 12px round + actions), slate-dark content well 360–480px with thin cream scrollbars (6px, rgba ivory 0.3 → 0.5 on hover), cloud-medium pill CTAs at 14px, `result-view` variant strips content padding to 0.
- **`modal`** — `dialog.modal_wrap` opens with fadein 400ms ease-out; `::backdrop` is slate-dark at 80% via color-mix.
- **`slider-dots`** — carousel position dots: 12px circles, cloud-light rest, slate-light on active/hover, 6px margins. Hidden slides sit at opacity 0.3 and fade to 1 over 0.2s.
- **`video-player`** — black 16px frame; iframe container absolutely fills and stays hidden until `.active`; thumbnail flex-fills; play button dead-centers via translate(−50%, −50%).
- **Card type contrast ( binding )** — title: Inter 600 at display-s (20–24px, 1.3), slate-dark; body: Source Serif 4 400 at ≥18px (text-lg), slate-dark, 1.4 line-height. Body must read one clear step below the title and never at micro sizes (no text-sm card descriptions). Meta rows (where present): 1px rgba(20,20,19,0.12–0.16) top hairlines, mono uppercase 12–14px +0.08em label left, sans value right, links underlined; dark 8px CTA with arrow closes the card.
- News/research list rows separate with top-only 1px dividers, not boxed cards — archive density.

### Inputs & Forms

- **`text-input`** — ivory fill, 1px ivory-dark border, 8px radius, 14px 16px padding. Focus ring is the single cool/blue moment; error is poppy red. Newsletter/footer subscribe runs inline with the primary button attached.

### Badges & Status

- **`badge-mono`** — transparent, mono 12–14px, 1px cloud-light border, 4px radius. Version tags, dates, kickers. Never filled color.
- **`announcement-banner`** — 44px dark strip ABOVE the nav for launches; detail-xs ivory text + inline link. Content is dynamic — currently the latest blog post. Homepage only — not rendered on other pages. On mobile the label hides and the post title wraps centered over two lines. Dismisses per session.

### Navigation

- Height 68–70px, ivory/transparent over paper, 1px ivory-medium bottom border on scroll.
- Left: text wordmark (Inter 600, 21px) — no logo mark on-site; the spade artwork serves favicon/PWA only. Center/left: Research, Products (mega-dropdown, 68 item links observed), Company, News, Pricing. Right: Log in (quiet), Try Claude / Download (dark button).
- Products dropdown is a full-width panel with grouped columns + icons; opens 200ms, closes on blur.
- Mobile: hamburger (2 lines, 0.4rem gap, 45° rotate to X), full-screen ivory menu opening 400ms with clip-path wipe.

### Signature Components

- **Word-stagger hero** — H1 split into `.animate-word` spans, each `opacity:0; translateY(24px)`, transitioned 800ms `cubic-bezier(0.16,1,0.3,1)` with per-word stagger delay; `will-change` released on transitionend. The calm "typeset-then-settle" signature.
- **Launch canvas card** — full-bleed interactive card (canvas + copy states with graceful no-JS centered fallback), eased `cubic-bezier(0.2,0.8,0.2,1)`, copy hidden until the engine lays out.
- **Logo marquee** — 48s linear infinite customer-logo strip, each logo margined 2rem, pauses on container hover and under reduced-motion.
- **Rotating text** — inline word swap inside headlines: `.rotating-text-item` exits at translateY(−16px)/0 and enters from +16px, 500ms `cubic-bezier(0.16, 1, 0.3, 1)`; instant under reduced-motion.
- **Rich-text links** — `.u-rich-text a` / `.u-paragraph-m a` underline at 0.2em offset, 0.06em thickness; H1 links tighten to 0.08em offset.
- **Clamp/trim utilities** — `u-line-clamp-1…4`, `u-margin-trim` (first/last child margin reset), `u-child-contain` (children fill width, no top margin), `u-hide-if-empty` (empty/CMS-empty nodes display none), `u-sr-only` screen-reader text.
- **Footer** — dark slate chapter like the reference: full-width `#141413`, wordmark in ivory (no kicker, no buttons — contact lives in the Kontakt link group), 4–5 titled groups with real routes only (group titles sans 16px/600 ivory, links 16px sans in cloud-medium `#b0aea5`, hover ivory), then a legal row behind one ivory-faded-10 hairline (copyright only, 12px sans muted). Never a single-column link dump, never social-icon rows as the primary footer.
- **CTA room (`cta-room`)** — the page closer: a NORMAL paper section (transparent bg, never the footer dark), centered display-l headline in ink (one calm claim, no kicker above it), one-sentence serif lede in body-ink, then a dark primary button + quiet ink underline link. Every marketing page ends in a closer, never in whitespace — and the closer never borrows the footer's slate.
- **Archive rows** — news/research list pattern: title + mono date rows separated by top-only 1px ivory-medium dividers, no card chrome, tight 2rem gaps. Density signals archive; cards would signal marketing. Use rows for dated collections (blog, past trips, quiz, courses), cards for featured picks only. Entries belonging to one series keep chronological order and share a plain mono detail-xs kicker above the title (series name · part, e.g. "Themenreihe · Grundprinzipien in der Gegenreizung · Teil 1 von 4") in muted-ink — no badge borders, no fills, no color coding; pastels never mark UI groups. The homepage course index reuses the same rows + kickers for the next five upcoming schedule entries, with a quiet CTA to the full course list; the schedule is the single source of truth in `src/features/calendar/schedule.ts`.
- **Article type** — post pages follow the measured news-post pattern: Title-Case 52px/700 sans headline in full slate-dark ink (never all-caps — shouting titles are a content bug, fix the markdown), 15px/700 subject row in ink (supports several labels at 16px gaps, e.g. "Announcements · Beneficial Deployments"), 15px/400 agate date at -0.24px tracking, 24px header gaps, an optional product CTA button under the date (reference places "Get started" in the hero), 640px column of 17px serif at 1.55 in FULL ink (the reference body container sets slate-dark, not secondary gray — article paragraphs never render in muted gray), section heads at headline-5 25px/600/1.2.
- **Seminar/course detail pages** reuse the article pattern: centered 640px column (`margin-inline: auto`, same measure as `.news-article__body`); key facts (Format, Termine/Termin, Ort/Voraussetzung, Kosten, Zahlung, Anmeldung, Hinweis — rendered by the shared `CourseFacts` component in that order, Hinweis always last) as a full-width strip with top+bottom hairlines above the body — never a side column that strands a void on wide viewports; links inside the strip (WhatsApp, E-Mail, BBO) are underlined at 0.15em offset with a ↗ marker matching the mobile-drawer link icon, so contact actions read as tappable; sections at tight rhythm (1.75rem gaps, headings 0.75rem below); body copy and lists run 17px serif at 1.55 in full ink, same as article pages — never muted gray; body lists run flush with the text column (no indent, no bullets — bold lead-ins carry the structure); the action-button row sits 3rem below the closing copy so buttons breathe.

## Motion

Measured values — use exactly these instead of generic easings:

| Pattern         | Value                                                                                                                    | Use                                                                                                               |
| --------------- | ------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------- |
| Word reveal     | opacity 0→1, translateY 24px→0, 800ms cubic-bezier(0.16, 1, 0.3, 1), per-word stagger                                    | Hero H1/H2 headlines                                                                                              |
| Fade in         | fadein 400ms ease-out forwards                                                                                           | Sections entering viewport (home benefit cards stay static — hero word-stagger is the single orchestrated moment) |
| Menu open/close | 400ms ease-in-out, clip-path polygon wipe                                                                                | Mobile nav drawer                                                                                                 |
| Dropdown        | 200ms (open), 0ms delay                                                                                                  | Products mega-menu                                                                                                |
| Marquee         | 48s linear infinite (translateX 0→-50%)                                                                                  | Logo/customer strip (pauses on container hover + reduced-motion)                                                  |
| Word rotate     | opacity 1→0→1, translateY 0→∓16px, 500ms cubic-bezier(0.16, 1, 0.3, 1)                                                   | Rotating hero words (`.rotating-text-item`, exit −16px / enter +16px)                                             |
| Slide swap      | opacity 0.3→1, 200ms ease                                                                                                | Carousel slides (hidden slides sit at 0.3)                                                                        |
| Modal in        | fadein 400ms ease-out forwards; backdrop slate-dark at 80%                                                               | Dialog open (`dialog.modal_wrap`, `::backdrop` color-mix)                                                         |
| Image hover     | transform scale(1 → 1.05), 0.2s ease — ONLY inside linked cards (`.card:has(a)`, `.article_card:has(a)`, nav ad)         | Card/nav imagery with a link — never bare thumbnails, never card lift                                             |
| Scroll expand   | rest maxWidth/margins/radius → 100%/0/0px, cubic-out, scrubbed over 0.3 viewports from max(sectionCenter − 0.7vh, 200px) | Reference-only, opted out on-site: hero media stays a calm static card                                            |
| Ease token      | cubic-bezier(.165,.84,.44,1)                                                                                             | Hovers, small UI (buttons, links)                                                                                 |
| Launch ease     | cubic-bezier(0.2,0.8,0.2,1)                                                                                              | Launch canvas + big CTA                                                                                           |
| Image hover     | transform 0.2s ease                                                                                                      | Linked-card imagery scales 1→1.05 (guarded `:has(a)`) — thumbnails keep the transition with no scale              |

- No card translateY lifts, no button scale presses anywhere on the observed pages. Image scale 1.05/0.2s exists but ONLY inside cards that contain a link (`:has(a)`) — bare thumbnails never scale. Restraint IS the brand.
- `prefers-reduced-motion`: all word/rotation transitions forced `none`, opacity 1, translateY 0; marquee paused; menu wipe becomes instant.
- Focus-visible rings are the only instant (0ms) state change — accessibility beats choreography.

## Page-by-Page Observations

- Home (/): banner → nav → word-stagger H1 + lede + dark CTA → launch card → Latest releases (white elevated cards) → mission chapter ("build AI to serve humanity's long-term well-being") → dark chapter → customer marquee → footer. Rhythm: paper → interactive art → cards → dark → marquee → footer.
- /claude ("The AI for problem solvers"): product-led variant — same H1 pattern, then model cards, feature table rows, enterprise strip, dark CTA room. Pastel squares art dominates; copy stays short.
- /research: small-container prose, list rows with mono dates, minimal imagery — archive density, tight 2rem gaps, top-divider rows.
- /news (Newsroom): same archive pattern + featured hero card + speaker/video cards (16px media radius).
- /company: mission + leadership grid + PBC/transparency links; footer carries the institutional weight (board, constitution, economic futures).

## Voice & Language

Measured across / (H1: "AI research and products that put safety at the frontier"), /claude ("The AI for problem solvers"), /pricing (H1: one word, "Pricing"), /news ("Newsroom"), /research ("Research"), /engineering.

- Headlines are 1–8 words, plain nouns or calm claims. No exclamation marks, no superlatives ("best", "ultimate", "revolutionary" appear zero times in H1/H2s), no verbs pushing urgency ("Get", "Don't miss", "Limited").
- Ledes are one sentence of institutional fact ("Anthropic is a public benefit corporation dedicated to..."), not benefit bullets.
- CTA pair is always self-serve dark button first ("Try Claude" 9x measured) + quiet secondary link ("Contact sales" 5x, "Learn more" 8x). The secondary never shouts — no color fill, no arrow.
- Dates are human long-form ("Oct 7, 2026", 15x on news) in mono or quiet sans next to the title — never badges, never pills with color fill.
- Research topics are named as fields ("Alignment", "Interpretability", "Societal Impacts"), creating authority through taxonomy rather than adjectives.
- Rule for small sites: three headline lengths only — page H1 (one claim), section H2 (2–5 words), card titles (noun phrases). One CTA pair per viewport. Dates in mono beside titles.

## Do's and Don'ts

### Do

- Keep the page on ivory-light — white is for cards, never the canvas.
- Set every headline in Inter 700/600 with fluid clamp sizes and 1.1–1.3 line-heights.
- Use the dark 8px button as the default CTA; clay only for launch accents.
- Reveal headlines word-by-word (800ms, 0.16/1/0.3/1, 24px rise, stagger).
- Alternate paper → oat card → dark chapter for rhythm; separate marketing sections with one medium gap (fluid token, no fixed air).
- Border everything at 1px ivory-medium; elevate with paper-tone layering, never stacked shadows. No card carries a shadow — all cards are flat oat #e3dacc.
- Label DATA with mono/uppercase detail-xs kickers (facts strips, badges, row meta); never put a kicker above a title — titles stay pure sans.
- Text selection is translucent clay rgba(204,120,92,.5) (measured on the reference) — never the default blue, never a dark tint.

### Don't

- Don't use full-pill buttons — 8px is the brand; pills are for badges/circles only.
- Don't add card lifts, image zooms, or button scales on hover — hovers change fill/border only. Exception: imagery inside a card that contains a link scales 1→1.05 over 0.2s (`:has(a)` guard); bare images never scale.
- Don't introduce cobalt/blue CTA color or 2px outlines — the palette is warm paper + dark slate + clay.
- Don't set headlines in serif or drop body below 1.4 — the sans-voice/serif-reading split is the typographic identity.
- Don't gradient, glass-blur, or glow — depth is paper layering + one whisper shadow.
- Don't double-pad block boundaries — one side owns each gap (see single-sided rhythm).
- Don't cool the grays — every neutral stays warm (slate/cloud/ivory, never slate-blue).
- Don't border images, media frames, cards, pills, or chips — surfaces separate by tone, never by outline. Borders survive only where they ARE the pattern: divider rows/hairlines, table structure, form inputs, buttons, and focus rings.

## Responsive Behavior

| Name         | Width     | Key Changes                                                                             |
| ------------ | --------- | --------------------------------------------------------------------------------------- |
| Mobile       | < 480px   | Single column; display-xxl → display-l; nav → hamburger + full-screen menu; grids stack |
| Large mobile | 480–767px | Slightly wider column; media keeps 16px radius; marquee continues                       |
| Tablet       | 768–991px | 2-col grids begin; dropdown condenses; section gaps stay fluid (token)                  |
| Desktop      | 992px+    | Full 12-col grid; max 1432px container; hero at full clamp sizes                        |
| Wide         | > 1432px  | Centered with paper gutters; dark chapters still full-bleed 100vw                       |

- Touch targets: primary buttons ≥48px height; icon circles 44px; list rows fully tappable.
- Type scales fluidly — no breakpoint jumps; only layout reflows.
- Images keep aspect, never crop art direction; video holds 16:9 in 16px frames.

## Iteration Guide

1. Start from the Starter Kit: drop in the `:root` tokens and the page scaffold before styling anything.
2. Then work component-by-component in this order: type → buttons → header → hero → cards → dark chapter → footer → motion.
3. Reference tokens literally (`{colors.slate-dark}`, `{typography.display-xxl}`, `{rounded.main}`) — never paraphrase.
4. Motion values are normative (800ms word reveal, 400ms menu, 200ms dropdown, 48s marquee) — do not invent timings.
5. Pastels stay inside artwork; if a pastel appears in UI chrome, it is a bug.
6. Validate contrast: slate-dark on ivory-light, ivory-light on slate-dark, slate-light body on ivory — all must pass AA.

## Known Gaps

- Exact per-word stagger ms and viewport-trigger thresholds were not extractable from static HTML — implement 60–90ms stagger, 15% threshold, then tune visually.
- Display and text faces load from Google Fonts (Inter + Source Serif 4); if offline, they fall back to system sans/Georgia with identical size/weight/line-height tokens.
- Form validation, search, and authenticated (console) surfaces were not captured — extend with sand/dark patterns when needed.
- Dark-mode (prefers-color-scheme) site-wide theme was not published on these pages — dark appears as chapters, not a mode; keep the site light-first with dark rooms.
- Covered in-spec since v2: portable tokens, page scaffold, card / archive-row / CTA-room markup, artwork rules (see Starter Kit). Still open: exact stagger ms, form validation, search, authenticated surfaces.
