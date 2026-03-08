---
version: v2
name: Anthropic-design
description: Anthropic's web design system as observed on anthropic.com (Oct 2026) — warm editorial paper canvas, serif-led calm authority, safety-first voice, dark-slate 8px CTAs, word-stagger reveals and chapter-like light/dark rhythm. Replaces the Meta-commerce spec for the alex-bridge redesign.

colors:
  clay: "#d97757"
  accent: "#c6613f"
  slate-dark: "#141413"
  slate-medium: "#3d3d3a"
  slate-light: "#5e5d59"
  ivory-light: "#faf9f5"
  ivory-medium: "#f0eee6"
  ivory-dark: "#e8e6dc"
  cloud-light: "#d1cfc5"
  cloud-medium: "#b0aea5"
  cloud-dark: "#87867f"
  white: "#ffffff"
  olive: "#788c5d"
  oat: "#e3dacc"
  cactus: "#bcd1ca"
  sky: "#6a9bcc"
  heather: "#cbcadb"
  fig: "#c46686"
  coral: "#ebcece"
  manilla: "#ebdbbc"
  kraft: "#d4a27f"
  orchid: "#e5cada"
  poppy: "#de6262"
  peach: "#ebc9b7"
  pencil: "#f0ac54"
  matcha: "#ced6bf"
  mineral: "#629987"
  cloud-blue: "#c5d3e0"
  plum: "#827dbd"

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
    fontSize: clamp(1rem, 0.96rem + 0.16vw, 1.125rem)
    fontWeight: 400
    lineHeight: 1.4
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
  section-xs: 2rem
  section-sm: 4rem
  section-md: 6rem
  section-main: 10rem
  section-lg: 14rem
  page-top: 12rem
  container: 89.5rem
  container-small: 56.25rem
  gutter: 2rem

components:
  button-primary:
    backgroundColor: "{colors.slate-dark}"
    textColor: "{colors.ivory-light}"
    typography: "{typography.paragraph-s}"
    rounded: "{rounded.main}"
    padding: "0.875rem 1.5rem"
  button-primary-hover:
    backgroundColor: "{colors.slate-medium}"
    textColor: "{colors.ivory-light}"
  button-coral:
    backgroundColor: "{colors.clay}"
    textColor: "{colors.ivory-light}"
    typography: "{typography.paragraph-s}"
    rounded: "{rounded.main}"
    padding: "0.875rem 1.5rem"
  button-sand:
    backgroundColor: "{colors.ivory-dark}"
    textColor: "{colors.slate-medium}"
    typography: "{typography.paragraph-s}"
    rounded: "{rounded.main}"
    padding: "0.875rem 1.5rem"
  card-standard:
    backgroundColor: "{colors.ivory-light}"
    rounded: "{rounded.large}"
    padding: "2rem"
    border: "1px solid {colors.ivory-medium}"
  card-elevated:
    backgroundColor: "{colors.white}"
    rounded: "{rounded.large}"
    padding: "2rem"
    border: "1px solid {colors.ivory-medium}"
    shadow: "rgba(20, 20, 19, 0.05) 0px 4px 24px 0px"
  card-dark:
    backgroundColor: "{colors.slate-dark}"
    textColor: "{colors.ivory-light}"
    rounded: "{rounded.large}"
    padding: "2rem"
    border: "1px solid {colors.slate-medium}"
  text-input:
    backgroundColor: "{colors.ivory-light}"
    textColor: "{colors.slate-dark}"
    typography: "{typography.paragraph-s}"
    rounded: "{rounded.main}"
    padding: "0.875rem 1rem"
    border: "1px solid {colors.ivory-dark}"
  badge-mono:
    backgroundColor: "transparent"
    textColor: "{colors.slate-light}"
    typography: "{typography.mono}"
    rounded: "{rounded.small}"
    padding: "0.25rem 0.5rem"
    border: "1px solid {colors.cloud-light}"
  announcement-banner:
    backgroundColor: "{colors.slate-dark}"
    textColor: "{colors.ivory-light}"
    typography: "{typography.detail-xs}"
    padding: "0.75rem 2rem"
  cta-room:
    backgroundColor: "{colors.slate-dark}"
    textColor: "{colors.ivory-light}"
    typography: "{typography.display-l}"
    rounded: "{rounded.large}"
    padding: "4rem 2rem"
    border: "1px solid {colors.slate-medium}"
  archive-row:
    backgroundColor: "transparent"
    textColor: "{colors.slate-dark}"
    typography: "{typography.paragraph-s}"
    padding: "1.5rem 0.5rem"
    border: "1px solid {colors.ivory-medium}"
  hero-editorial:
    backgroundColor: "{colors.ivory-light}"
    textColor: "{colors.slate-dark}"
    typography: "{typography.display-xxl}"
    padding: "{spacing.page-top} {spacing.gutter} {spacing.section-main}"
  footer-region:
    backgroundColor: "{colors.ivory-light}"
    textColor: "{colors.slate-light}"
    typography: "{typography.paragraph-s}"
    padding: "{spacing.section-md} {spacing.gutter}"
    border: "1px solid {colors.ivory-medium}"
---

## Overview

Anthropic.com reads as a calm research institution that happens to ship products — the inverse of a hardware merchandiser. The homepage hero (H1: "AI research and products that put safety at the frontier", sub: "AI will have a vast impact on the world. Anthropic is a public benefit corporation...") sets the voice: institutional, safety-first, zero hype verbs. Every page follows the same editorial rhythm: ivory paper canvas, serif display type at fluid clamp sizes, one dark-slate CTA, generous 6–14rem section gaps, and full-width dark chapters that break the container for emphasis.

The signature interaction is the word-stagger hero reveal: headline words start at opacity 0 / translateY(24px) and ease up over 800ms with cubic-bezier(0.16, 1, 0.3, 1), each word delayed by a per-word stagger variable. Below that, pages alternate calmly between ivory-light sections, white elevated cards, and slate-dark chapters. No gradients, no glow, no glass — depth comes from paper-tone layering and one whisper-soft shadow.

Key characteristics:
- Warm paper canvas (ivory-light #faf9f5 page, ivory-medium #f0eee6 borders, ivory-dark #e8e6dc sand surfaces) — never pure-white page backgrounds
- Sans-led display hierarchy: Inter for every headline at 700 (page/section) or 600 (cards); Source Serif 4 body at 400/1.4; Inter/mono for UI and labels
- Single dark CTA: slate-dark #141413 8px button with ivory text; clay #d97757 / accent #c6613f reserved for rare brand moments
- Pastel illustration palette (cactus, heather, peach, plum, mineral, manilla) used ONLY inside artwork — never as UI chrome
- Motion restraint: 800ms word reveals, 400ms fades/menus, 200ms dropdowns, one 48s marquee; everything disabled under prefers-reduced-motion
- Chapter rhythm: light sections breathe at 10rem gaps; dark slate chapters run full-bleed to reset attention

## Colors

> Source pages: anthropic.com/ (homepage, Webflow), /claude (product), /research, /news, /company (Next.js). Swatch hexes extracted from ant-brand.shared CSS; page-level tokens observed inline Oct 2026.

### Brand & Accent
- Clay ({colors.clay}): announcement accents, rare brand highlights, illustration lead. The warmest chromatic signal on the site.
- Brand accent ({colors.accent}): deeper burnt-orange for pressed/hover states of clay elements.
- Coral ({colors.coral}) / Peach ({colors.peach}) / Kraft ({colors.kraft}): illustration-only tints. Never body text, never buttons.

### Surface
- Ivory light ({colors.ivory-light}): page background and light-theme token. The emotional foundation.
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

### Dark theme
- Background {colors.slate-dark}, text {colors.ivory-light}, borders {colors.slate-medium}, secondary text {colors.cloud-medium}. Dark chapters are full-bleed sections, not cards — the whole room goes dark, then returns to paper.
- The site always opens in the light ivory theme, like anthropic.com, regardless of OS setting. Dark is strictly opt-in via the header toggle and persists in localStorage — never auto-applied.

### Illustration-only pastels
Olive, oat, cactus, sky, heather, fig, manilla, orchid, poppy, pencil, matcha, mineral, cloud-blue, plum — these appear 8–17x each inside the Claude product artwork (squares-on-the-line launch art, model cards) and NEVER as text, borders, or buttons. Treat them as picture content.

## Typography

### Font Family
Inter for ALL display roles — verified on the reference: the homepage H1 (`u-display-xl`) and every `u-display-*` class resolve to the grotesque sans at weight 700 (xxl/xl/l) or 600 (m/s). Source Serif 4 (Georgia fallback) carries ALL body copy at 400 with 1.4 line-height. Inter also serves UI (buttons, nav, inputs); JetBrains Mono serves eyebrows, labels, code. A serif-display utility exists on the reference but headlines never use it — serif display is the exception, not the rule.

### Hierarchy

| Token | Size (fluid) | Weight | Line Height | Use |
|---|---|---|---|---|
| `{typography.display-xxl}` | clamp(3rem → 5rem / 48–80px) | 700 | 1.1 | Homepage hero H1 |
| `{typography.display-xl}` | clamp(2.5rem → 4rem / 40–64px) | 700 | 1.1 | Product hero, dark chapter openers |
| `{typography.display-l}` | clamp(2rem → 3rem / 32–48px) | 700 | 1.1 | Section openers ("Latest releases", research themes) |
| `{typography.display-m}` | clamp(1.75rem → 2rem / 28–32px) | 600 | 1.2 | Card titles, feature names |
| `{typography.display-s}` | clamp(1.25rem → 1.5rem / 20–24px) | 600 | 1.3 | Small section titles |
| `{typography.paragraph-l}` | clamp(1.375rem → 1.5rem / 22–24px) | 400 | 1.4 | Hero sub / lede (serif) |
| `{typography.paragraph-m}` | clamp(1.125rem → 1.25rem / 18–20px) | 400 | 1.4 | Intro paragraphs (serif) |
| `{typography.paragraph-s}` | clamp(1rem → 1.125rem / 16–18px) | 400 | 1.4 | Standard body, article text (serif) |
| `{typography.detail-xs}` | clamp(11–12px), 500, +0.08em | 500 | 1.4 | Eyebrows, footer group titles, banner text (uppercase, mono or sans) |
| `{typography.mono}` | 14px | 400 | 1.6 | Code, kickers, timestamps |

### Principles
- Sans for voice, serif for reading: bold/semi-bold Inter headlines carry the institutional claim; regular Source Serif 4 body carries the explanation. Never the reverse.
- Two headline weights only: 700 for xxl/xl/l page and section anchors, 600 for m/s card and feature titles.
- Body is always serif 400 at 1.4 — tighter than dashboard norms, closer to print. UI chrome (buttons, nav, inputs, badges) stays sans/mono.
- Uppercase micro-labels carry the tracking (0.08em); headlines carry none (0em token).
- Fluid clamp() on every display/paragraph token — type scales continuously, not in breakpoint jumps.
- Headlines use `text-wrap: balance`; paragraphs use `text-wrap: pretty` — both measured on the reference classes.
- Senior-friendly type scaling: header A−/A+ control sets the root font-size (87.5 / 100 / 112.5 / 125%, default 100%, persists in localStorage). All rem-based type (headings, Tailwind text, body copy) scales with it; px micro-chrome (eyebrows, nav, badges) stays fixed. Below 1024px the control moves into the menu drawer as a labeled row to keep the top bar compact.

## Layout

### Spacing System
- Base 8px vocabulary present but section rhythm dominates: xs 2rem · sm 4rem · md 6rem · main 10rem · lg 14rem · page-top 12rem. Marketing sections separate at main (10rem); dark chapters often run lg (14rem).
- Card padding 2rem; gaps scale xs→xl via space tokens; page gutters 2rem. The homepage hero pads md (6rem) above and below — the sticky header already occupies the top of the viewport, so page-top (12rem) spacing is not used there.

### Grid & Container
- Max container {spacing.container} = 89.5rem (1432px), centered; small container 56.25rem (900px) for prose/research pages.
- 12-column grid with named column spans; feature rows span asymmetric (media spans 9, text spans 6).
- Hero: centered editorial column, headline max ~14–20ch, lede below, single CTA row. Product pages add a wide media card below the copy.
- Full-bleed dark chapters break the container (100vw) for emphasis, then return to contained paper.

### Whitespace Philosophy
Whitespace is chapter pacing, not product padding. Light sections give copy 10rem of air; the eye rests; then a dark chapter resets attention. Inside cards, padding stays modest (2rem) so the SECTION air — not card chrome — carries the luxury. Research/news list pages run tighter (2–4rem row gaps) because density signals archive, not marketing.

## Elevation & Depth

| Level | Treatment | Use |
|---|---|---|
| 0 (paper) | No shadow, no border | Page canvas, inline text |
| 1 (contained) | 1px solid ivory-medium #f0eee6 | Standard cards, dividers, footer top border |
| 2 (ring) | 0 0 0 1px cloud-light on interactive states | Button/card hover-focus halos |
| 3 (whisper) | rgba(20,20,19,0.05) 0 4px 24px | Elevated white cards, product screenshots |

- Border width is always 1px (.0625rem token). No 2px outlines anywhere.
- Radius: small 4px (badges, tags) · main 8px (buttons, inputs, cards) · large 16px (featured cards, media) · round 100vw (pills, icon circles). Buttons are 8px — NOT full pills. This is the sharpest break from Meta: Anthropic buttons are softly squared, pills are reserved for tiny badges/tabs.
- Decorative depth comes from chapter alternation (ivory → white card → slate-dark room) and pastel artwork, never from stacked shadows.

## Shapes

### Border Radius Scale

| Token | Value | Use |
|---|---|---|
| `{rounded.small}` | 4px | Badges, mono kickers, tiny tags |
| `{rounded.main}` | 8px | Buttons, inputs, standard cards (dominant radius) |
| `{rounded.large}` | 16px | Featured cards, video/media frames |
| `{rounded.round}` | 100vw | Circular icon buttons, marquee pills, avatar dots |

### Media Geometry
- Hero/product media sits in large (16px) frames, often full-container-width below the copy — not beside it.
- Research/news thumbnails are small rectangles; no circles except utility icons.
- Launch art runs full-bleed inside cards whose height derives from section spacing (section-large × 2 + 12.5rem; mobile min(36rem, 150vw)).

## Components

### Buttons
- **`button-primary`** — dark slate 8px button, ivory text, 16–18px/500 text, padding ~14px 24px. Hover → slate-medium. The ONLY marketing CTA on most pages ("Try Claude", "Download app"). No arrow icon, no uppercase.
- **`button-coral`** — clay fill for rare launch moments (Haiku 5.5 hero accents). Same geometry as primary.
- **`button-sand`** — ivory-dark fill, slate text for secondary actions on paper ("Contact sales", "Read research").
- Icon circles are 100vw round, 40–48px, 1px border — never filled dark except in nav hamburger.

### Cards & Containers
- **`card-standard`** — ivory card, 16px (featured) or 8px radius, 1px ivory-medium border, 2rem padding. Research rows, feature tiles.
- **`card-elevated`** — white card + whisper shadow for screenshots, pricing highlight, speaker cards.
- **`card-dark`** — slate-dark room card inside light pages for code/terminal moments (mono type).
- News/research list rows separate with top-only 1px dividers, not boxed cards — archive density.

### Inputs & Forms
- **`text-input`** — ivory fill, 1px ivory-dark border, 8px radius, 14px 16px padding. Focus ring is the single cool/blue moment; error is poppy red. Newsletter/footer subscribe runs inline with the primary button attached.

### Badges & Status
- **`badge-mono`** — transparent, mono 12–14px, 1px cloud-light border, 4px radius. Version tags, dates, kickers. Never filled color.
- **`announcement-banner`** — 44px dark strip ABOVE the nav for launches; detail-xs ivory text + inline link. Content is dynamic — currently the latest blog post. On mobile the label hides and the post title wraps centered over two lines. Dismisses per session.

### Navigation
- Height 68–70px, ivory/transparent over paper, 1px ivory-medium bottom border on scroll.
- Left: wordmark (SVG). Center/left: Research, Products (mega-dropdown, 68 item links observed), Company, News, Pricing. Right: Log in (quiet), Try Claude / Download (dark button).
- Products dropdown is a full-width panel with grouped columns + icons; opens 200ms, closes on blur.
- Mobile: hamburger (2 lines, 0.4rem gap, 45° rotate to X), full-screen ivory menu opening 400ms with clip-path wipe.

### Signature Components
- **Word-stagger hero** — H1 split into `.animate-word` spans, each `opacity:0; translateY(24px)`, transitioned 800ms `cubic-bezier(0.16,1,0.3,1)` with per-word stagger delay; `will-change` released on transitionend. The calm "typeset-then-settle" signature.
- **Launch canvas card** — full-bleed interactive card (canvas + copy states with graceful no-JS centered fallback), eased `cubic-bezier(0.2,0.8,0.2,1)`, copy hidden until the engine lays out.
- **Logo marquee** — 48s linear infinite customer-logo strip, each logo margined 2rem, pauses on reduced-motion.
- **Footer** — 9 link groups × dense lists (92 link wraps observed: Products, Models, Solutions, Claude Platform, Resources, Programs, Help and security, Company, Terms and policies), group titles detail-xs uppercase, links paragraph-s slate-light; bottom row PBC/Ireland entities + legal caption. On small sites mirror at reduced scale: 4–5 titled groups, real routes only, same mono titles and quiet links — never a single-column link dump, never social-icon rows as the primary footer.
- **CTA room (`cta-room`)** — the page closer: full-width slate-dark room (8–16px radius when inset, border slate-medium), serif display-l headline (one calm claim), one-sentence lede in cloud-medium, then the standard dual CTA (dark-on-dark primary becomes ivory-fill or clay; secondary is a quiet link). Seen as the dark chapter + final band on product/pricing flows. Every marketing page ends in a room, never in whitespace.
- **Archive rows** — news/research list pattern: title + mono date rows separated by top-only 1px ivory-medium dividers, no card chrome, tight 2rem gaps. Density signals archive; cards would signal marketing. Use rows for dated collections (blog, past trips), cards for featured picks only.

## Motion

Measured values — use exactly these instead of generic easings:

| Pattern | Value | Use |
|---|---|---|
| Word reveal | opacity 0→1, translateY 24px→0, 800ms cubic-bezier(0.16, 1, 0.3, 1), per-word stagger | Hero H1/H2 headlines |
| Fade in | fadein 400ms ease-out forwards | Sections, cards entering viewport |
| Menu open/close | 400ms ease-in-out, clip-path polygon wipe | Mobile nav drawer |
| Dropdown | 200ms (open), 0ms delay | Products mega-menu |
| Marquee | 48s linear infinite (translateX 0→-50%) | Logo/customer strip |
| Scroll expand | rest maxWidth/margins/radius → 100%/0/0px, cubic-out, scrubbed over 0.3 viewports from max(sectionCenter − 0.7vh, 200px) | Reference-only, opted out on-site: hero media stays a calm static card |
| Ease token | cubic-bezier(.165,.84,.44,1) | Hovers, small UI (buttons, links) |
| Launch ease | cubic-bezier(0.2,0.8,0.2,1) | Launch canvas + big CTA |
| Image hover | transform 0.2s ease | Thumbnails only — NO card lift, NO image scale-up |

- No card translateY lifts, no button scale presses, no image zoom on hover anywhere on the observed pages. Restraint IS the brand.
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
- Alternate paper → white card → dark chapter for rhythm; separate marketing sections with 10rem air.
- Border everything at 1px ivory-medium; elevate with whisper shadow, never stacked shadows.
- Label with mono/uppercase detail-xs kickers; keep body at 1.4 line-height.

### Don't
- Don't use full-pill buttons — 8px is the brand; pills are for badges/circles only.
- Don't add card lifts, image zooms, or button scales on hover — hovers change fill/border only.
- Don't introduce cobalt/blue CTA color or 2px outlines — the palette is warm paper + dark slate + clay.
- Don't set headlines in serif or drop body below 1.4 — the sans-voice/serif-reading split is the typographic identity.
- Don't gradient, glass-blur, or glow — depth is paper layering + one whisper shadow.
- Don't cool the grays — every neutral stays warm (slate/cloud/ivory, never slate-blue).

## Responsive Behavior

| Name | Width | Key Changes |
|---|---|---|
| Mobile | < 480px | Single column; display-xxl → display-l; nav → hamburger + full-screen menu; grids stack |
| Large mobile | 480–767px | Slightly wider column; media keeps 16px radius; marquee continues |
| Tablet | 768–991px | 2-col grids begin; dropdown condenses; section air 10rem → 6rem |
| Desktop | 992px+ | Full 12-col grid; max 1432px container; hero at full clamp sizes |
| Wide | > 1432px | Centered with paper gutters; dark chapters still full-bleed 100vw |

- Touch targets: primary buttons ≥48px height; icon circles 44px; list rows fully tappable.
- Type scales fluidly — no breakpoint jumps; only layout reflows.
- Images keep aspect, never crop art direction; video holds 16:9 in 16px frames.

## Iteration Guide

1. Work component-by-component in this order: tokens → type → buttons → header → hero → cards → dark chapter → footer → motion.
2. Reference tokens literally (`{colors.slate-dark}`, `{typography.display-xxl}`, `{rounded.main}`) — never paraphrase.
3. Motion values are normative (800ms word reveal, 400ms menu, 200ms dropdown, 48s marquee) — do not invent timings.
4. Pastels stay inside artwork; if a pastel appears in UI chrome, it is a bug.
5. Validate contrast: slate-dark on ivory-light, ivory-light on slate-dark, slate-light body on ivory — all must pass AA.

## Known Gaps

- Exact per-word stagger ms and viewport-trigger thresholds were not extractable from static HTML — implement 60–90ms stagger, 15% threshold, then tune visually.
- Display and text faces load from Google Fonts (Inter + Source Serif 4); if offline, they fall back to system sans/Georgia with identical size/weight/line-height tokens.
- Form validation, search, and authenticated (console) surfaces were not captured — extend with sand/dark patterns when needed.
- Dark-mode (prefers-color-scheme) site-wide theme was not published on these pages — dark appears as chapters, not a mode; keep the site light-first with dark rooms.
