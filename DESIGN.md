# Design system

## Binding visual specification

This German Bridge-teaching site uses the official GOV.UK Design System through
`govuk-frontend` 6.6 or later. Render the GOV.UK component classes and Sass
tokens consistently across every route. The site is not a UK government
service, so it must not imply government affiliation.

### Branding and typography

- Use the GOV.UK Generic Header and footer patterns. The header uses the
  site's blue (`#1d70b8`) with white `Bridge mit Alexander` service text. Do
  not use the GOV.UK logotype, Crown or Coat of Arms, Crown copyright notice,
  OGL mark, or GDS Transport font.
- Use one 60px blue header bar at every viewport. Align the wordmark on the left
  (`govuk-font` size 27 bold: 21px mobile, 27px from tablet; always smaller
  than the homepage hero H1, which is 32px mobile / 48px from tablet) and a full-height `Menü` toggle on the right. No rule between the
  bar and the blue hero.
- Logotype: a solid spade mark (`app-nav-header__logo-mark`, inline SVG,
  `currentColor`, 24px mobile / 30px from tablet, 10px gap) before the
  wordmark, mirroring the GOV.UK mark-plus-wordmark rhythm without the Crown.
  The mark is decorative (`aria-hidden`); the link name stays the site name.
- Favicons and app icons use the same white spade on a square `#1d70b8`
  field (spade inset further on the maskable and Apple touch icons).
- Open Graph images (`src/lib/og.tsx`, 1200×630, New Transport AA) are
  crop-safe: a `#1d70b8` field with every element centred inside the central
  580px column, so square crops (WhatsApp, iMessage, small X cards) lose
  nothing. Keep text minimal and large: a 96px white spade, then the bold
  white title (84/68/56px by length); detail pages add the bold 34px
  wordmark below at 85% opacity. The root card's title is the wordmark itself.
  A 20px `#d2e2f1` bottom band closes the card. The root and every
  `/[collection]/[slug]` page use
  generated cards; no photos.
- The `Menü` toggle opens an in-flow `#super-navigation-menu` drawer beneath
  the bar. Keep the drawer flush with the bar, with an `Angebote und Inhalte`
  section containing the six primary links and an `Aktuelle Kurse` section
  listing the current course pages. Follow the `Menu panel` rules below. Support Escape, outside-click and route-change closing, and keep the
  full navigation available when JavaScript is disabled.
- Use a three-tier page template. Tier 1 (`/`) has the blue header, a full-width
  blue hero, quick links, a standard GOV.UK notification
  banner (`Neu im Blog`, linked latest post) with `govuk-spacing(6)` below it before
  the content rule, and white content below. Tier 2 (`/kurse`, `/holiday`,
  `/blog`, `/file`, `/quiz`) uses the same header followed by light-blue
  (`govuk-colour('blue', $variant: 'tint-80')`, `#d2e2f1`) breadcrumb and title
  bands with standard dark text and breadcrumbs. Only the homepage has the
  subtle `rgba(255, 255, 255, 0.25)` bottom rule below its header bar, above
  the blue hero. Tier 3 detail pages use the white GOV.UK
  template: a width-container, parent breadcrumbs before the main wrapper,
  then a two-thirds content column and one-third RelatedContent sidebar where
  relevant.
- The `/kurse` index has three sections under a `ContentsList` (see Table of contents):
  `Dienstags-Reihe`, `Weitere Kurse und Seminare` and `Terminplan`, each with a
  `govuk-heading-l` and a thin underline. In any list (`app-card-list`) under an underlined heading, the heading rule is the only line above the first item: the first item has no top border, just a 20px gap. The Dienstags-Reihe presents
  fixed-slot weekly series like an episode guide: a 5px brand-blue left rule,
  a bold kicker with weekday and time, the linked title, one line of
  description, Wo/Kosten fact rows and a GOV.UK table of date and topic, with a
  blue `Nächster Termin` tag on the next topic. Weitere Kurse lists each other
  course once as a card (linked title, description, then Termine, Uhrzeit,
  Format or Ort, Kosten as bold-label fact rows), sorted by next date, with
  entirely past courses in a collapsed GOV.UK Details section labelled
  `Vergangene Kurse anzeigen`.
  Highlight the next session for series already underway.
  Demo courses appear only outside production (or with `SHOW_TEST_COURSES=true`
  for staging); production never lists or serves them.
  The Terminplan has shareable month and format filters. Offer the current month
  and every published month, including past months. Use the same course
  sessions for the course listings and the calendar. Show the selected
  month in a seven-column GOV.UK table from Monday to Sunday. Keep the weekday
  headers short visually and provide full accessible names. Link dates with
  sessions and give each date link an accessible date, count, and topic label.
  Let the date link fill the whole day cell so users can open its schedule by
  selecting anywhere in that cell. Keep course topic links above the date
  target so they still open their course page.
  Link each short topic to its course page when one exists.
  Use thin full-cell borders, a muted weekday header and empty cells, and a
  subtle selected-day tint. Keep desktop week rows at least five rem tall, with
  rows growing to fit linked topics stacked below the date. Highlight today
  clearly. On mobile, show centered dates and event dots in a compact grid with
  at least 44-pixel date links. List each event-bearing date once below the grid
  with its linked topics, without repeating event counts. Hide that preview list
  when a day is selected. Show only the selected day's full session details
  below the calendar, with the topic before its time and format. Label past
  months in the calendar caption and an elapsed selected day once in its
  heading (`(vergangen)`), not with a tag on every session. Separate multiple topics on the same day with a
  thin mid-grey divider and a small gap in the desktop cells and mobile preview.
  Keep the past-course archive collapsed.
- Breadcrumb trails stop at the parent page and never repeat the current page.
- Use the supplied New Transport AA Web Regular and Bold faces throughout the
  site, followed by Helvetica, Arial, sans-serif fallbacks. Keep GOV.UK
  typography weights and sizes, including the bold generic-header homepage
  link. Do not serve or use GDS Transport font files.
- Set the document language to German. All interface labels, errors, empty
  states, and navigation text must be German.
- Use official GOV.UK heading and body classes, spacing, grid, colours,
  responsive breakpoints, and component patterns. Avoid custom visual systems
  and one-off styling.
- Use GOV.UK Frontend's native button palette, shadows, hover and focus states.
  Do not override primary or secondary button colours in site Sass.

### Reverse-engineered GOV.UK page patterns

- Use site blue `#1d70b8`, white `#ffffff`, GOV.UK functional surface
  `#f4f8fb`, text `#0b0c0c`, and hairline borders from the GOV.UK functional
  border tokens.
  Use the Frontend functional Sass colours where available.
- Keep the navigation collapsed at every viewport. The full-height white menu
  toggle opens a functional-surface in-flow drawer with course links and
  comfortable touch targets. The open toggle shares the drawer
  surface without a separating rule. Preserve the GOV.UK yellow keyboard focus
  treatment. Without JavaScript, hide the toggle and show the drawer.
- Menu panel (measured from the GOV.UK super navigation header; "desktop"
  means 769px and up):
  - Toggle: `govuk-font` size 19 bold, as on GOV.UK, chevron to the left of the label, 20px
    side padding, no dividing rule. Hover, open and focus states show a 3px bar
    inset 10px from each side, 1px above the bottom edge. Open text and bar use
    the link colour. The chevron flips without animation.
  - Panel: 30px top padding, 50px on desktop. No bottom border.
  - Headings: 24px bold at every width, with no rule beneath.
  - Links: 16px bold underlined, in the standard link colour. The whole list
    item is clickable. Mark the current page with `aria-current` only.
  - Descriptions: 16px regular in the main text colour, 5px below the link.
  - Primary links: two equal grid columns on desktop (row count = half the links, rounded up, via `--app-nav-rows`), filled top to
    bottom, then left to right, so any number of links fits (an odd count puts
    the extra link in the left column). One column below desktop.
  - Spacing: 15px padding under each item, plus a 10px margin (5px on desktop).
    Lists start 15px below the heading margin (10px on desktop) and end with
    25px padding (60px margin on desktop).
  - Below desktop, a 1px border separates the two sections, with 30px above the
    second heading.
- Tier 1 follows the GOV.UK homepage rhythm: one blue Generic Header bar and a
  full-width blue hero: a single h1 tagline ("Bring dein Bridge auf ein neues Niveau – Onlineunterricht mit Alexander"; no intro paragraph), then one inverse GOV.UK start button "Kurse finden" (/kurse). The hero has no portrait or other image. Follow the hero with a
  white quick-links section using five ActionLinks in a three-column grid (two rows, like "Popular on GOV.UK"; large ActionLinks use a 40px pale-blue #d2e2f1 disc with a black arrow, top-aligned to wrapping text, and items are spaced govuk-spacing(5) apart), then a quiet latest-blog strip.
  The `Nächste Kurstermine` row, placed between the profile row and the next-trip row (`app-border-top-blue`, two-thirds column, `govuk-heading-l`): the next three sessions from the schedule (date >= Berlin today) as a summary list, key = full date (`DateDisplay`, `full`) plus start time, value = course title linked to its page plus format on a second line; without upcoming sessions a short sentence replaces the list. It ends with an ActionLink "Alle Kurse und Termine" (/kurse). The page revalidates hourly so the Berlin date stays current.
  The `Quiz der Woche` row follows it (`app-border-top-blue`, two-thirds column, `govuk-heading-l`): one quiz chosen by Berlin calendar week, rotating oldest-first through all published quizzes, shown as a `govuk-heading-m` link (with suit symbols) to the quiz, then an ActionLink "Alle Quizfragen" (/quiz). The row is hidden when there are no quizzes.
  Lay out Alexander's profile (lead, "Mein Angebot" summary list, and the full biography as dated summary lists) and portrait in a two-thirds/one-third row, then the `Nächste Kurstermine` row, then the `Quiz der Woche` row, then the next
  trip in the same two-thirds/one-third row pattern. The next trip is a
  `Nächste Bridge-Reise` `govuk-heading-l`, the trip title as a
  `govuk-heading-m` link, a summary list with `Termin` and `Ort` (read from the
  trip's bold `Datum:`/`Ort:` lines; missing rows are omitted), and an
  ActionLink "Alle Bridge-Reisen ansehen"; the trip's first body image fills the
  one-third column (decorative, empty alt). No summary card. Structure the profile as a level-two
  heading, one `govuk-body-l` lead, and short `govuk-heading-m` level-three
  sections ("Mein Angebot", "Mein Weg zum Bridge", "Unterricht seit meiner Jugend",
  "Online-Unterricht"): dated summary lists (key = age or year, value = one short
  sentence) for the biography, a bulleted list for online teaching, and the summary list for
  the offer. There is no separate about page and no menu item for it. Below tablet the portrait sits above the profile text (CSS `order`; DOM keeps text first). Mark major rows with a 5px brand-blue top
  rule at every width, inset to the column gutters like GOV.UK's homepage,
  with 40px margin above and below it (60px from desktop); margins, not
  padding. Keep the blog tag on one line on mobile.
- Tier 2 section hubs use full-width light-blue (`#d2e2f1`) breadcrumb and title
  bands with standard dark breadcrumbs and text, a parent breadcrumb, XL
  heading and large lead in a two-thirds column; the content below returns to
  white. Keep the bands adjacent, align breadcrumbs to the full grid, and put
  the title band at the start of `<main>` with no second main-wrapper top
  padding. Space the heading and lead closely, with more room before the heading
  and below the lead. Subtitles are concise phrases of 3–7 words without a trailing
  period. Indexes use a single-column topic list: a section heading with a
  bottom hairline, bold `govuk-heading-s` links, concise `govuk-body`
  descriptions, and the GOV.UK document-list rhythm (observed on
  gov.uk/guidance/the-highway-code): each item has a 1px top rule, 25px above
  and 10px of padding below the rule, with no rule on the first item. Do not add
  row chevrons.
- Tier 3 content pages follow the GOV.UK answer-page template (observed on
  gov.uk/debt-advice): white page, breadcrumbs before `<main>` ending at the
  parent section, then a title row with only the `govuk-heading-xl` H1
  (`govuk-!-margin-bottom-6`, no caption). Below it, one grid row: a
  two-thirds reading column that opens with the lead as a plain `govuk-body`
  paragraph, and a one-third related-content column that starts level with that
  first paragraph (never beside the H1). Related content has a 2px blue top rule,
  a bold 19px heading, 19px links and 15px spacing. Section headings in the
  reading column are 24px bold (`govuk-heading-m`) with 20px below.
  Key facts (format, dates, cost, link to the registration section) are a `contact` block: a 1px
  grey left rule, 15px left padding, bold label then value, 30px below.
  On mobile the sidebar follows the content. Keep pages on topic: no
  cross-section link lists (such as `Mehr entdecken`); related content lists
  only siblings of the same section, and course sidebars link to current
  courses, not past ones.
- Course detail pages use this template with a `Kursdetails` level-two heading
  above one contact block of facts. Render course topics with GOV.UK level-two
  headings and bulleted lists. Compare course dates and topics in a captioned
  GOV.UK table with row headers for dates. Keep registration on the page and
  avoid repeating the general-offers inset when those links are already in the
  sidebar.
- Blog, travel, and quiz detail sidebars name their collection destination
  explicitly as `Alle Blogbeiträge`, `Alle Bridge-Reisen`, or `Alle Quizfragen`.
  Do not repeat the travel or quiz destination in the cross-links. Keep related
  blog entries. Collection detail dates belong to the semantic page header.
- Markdown body headings on detail pages start at level two beneath the page
  title, with level-three headings for subsections.
- Balance all GOV.UK headings site-wide (detail titles and Markdown headings
  included), and use pretty wrapping for all body paragraphs and course fact
  values. The nav chevron rotation is disabled under reduced motion. Keep
  multiline Markdown photo credits at readable 1.5 line-height. Article photos use display-sized WebP
  assets up to 1600px on the long edge with embedded metadata preserved.
- After a valid quiz submission, move keyboard focus to a named result group
  that holds a notification banner (green success variant when the answer is
  right, default blue when it is not). Replace the form with a plain list of the
  answers, with `Richtig` and `Falsch` tags, then an `Erläuterung` section and the
  next-question flow.
- Comfortable spacing (site-wide, last block of `govuk.scss`): one step more
  air than stock GOV.UK. Main wrapper 30/50px top and 50/60px bottom
  (phone/tablet+). Body text and lists use 1.5 line height and 20/25px
  bottom margin, `govuk-body-l` 1.45 and 25/30px. Headings L get 20/25px
  below and 30/40px above when they follow content; M and S get 15/20px
  below and 25/30px above (also when an M heading opens a `<section>` that
  follows content). List items 10px apart; summary list rows 15px
  vertical padding from tablet (below tablet key and value stack with stock
  GOV.UK spacing). Don't tighten these back per page.
- Use the GOV.UK type scale and spacing rhythm (16px body-small, 19px body,
  24px body-large; standard heading classes). Unclassed Markdown headings use
  the GOV.UK answer-page scale beneath the page title: 24px `h2` and 19px bold `h3`/`h4`. Keep reading measures within the two-thirds layout and use
  responsive GOV.UK grid gutters.
- The footer uses the GOV.UK functional surface with a 10px brand-blue top edge. Keep
  its site links and copyright in German and use no Crown or OGL marks.
- Icons are inline SVG with restrained geometry and `aria-hidden="true"` when
  decorative. Do not use emoji or icon fonts in interface chrome.

### Design tokens

GOV.UK Frontend supplies the base tokens: `govuk-spacing()` (0–9), the
`govuk-font()` type scale, `govuk-functional-colour()`, `govuk-colour()` tints,
`$govuk-border-width*`, `$govuk-focus-width`, `$govuk-gutter*` and the
mobile/tablet/desktop media queries. Site tokens live at the top of
`src/styles/govuk.scss` as `$app-*` Sass variables and derive only from those.
Site Sass uses tokens, not literal colours, rule widths, sizes or line
heights. The only literals left are small optical offsets, such as icon nudges
and the calendar dot.

| Group    | Token                                           | Value                                                |
| :------- | :---------------------------------------------- | :--------------------------------------------------- |
| Colour   | `$app-band-colour`                              | blue tint-80 `#d2e2f1`: title bands, ActionLink disc |
| Colour   | `$app-muted-background`                         | black tint-95: calendar header, empty cells          |
| Colour   | `$app-selected-background`                      | functional `surface-background`                      |
| Colour   | borders                                         | always `govuk-functional-colour(border)`             |
| Rules    | `$app-rule-hairline` / `-related` / `-brand`    | 1px / 2px / `$govuk-border-width` (5px)              |
| Sizes    | `$app-header-height`                            | 60px                                                 |
| Sizes    | `$app-touch-target`                             | 44px minimum tap target                              |
| Sizes    | `$app-icon-small` / `-medium` / `-large`        | 16px / 27px / 40px                                   |
| Sizes    | `$app-logo-mark` / `-tablet`                    | 24px / 30px                                          |
| Sizes    | `$app-fact-label-width`, `$app-portrait-mobile` | 7rem, 160px                                          |
| Type     | `$app-line-height-body` / `-lead` / `-compact`  | 1.5 / 1.45 / 1.25                                    |
| Stacking | `$app-z-cell-target` / `-content`               | 1 / 2                                                |

- Font sizes come from the GOV.UK scale (`govuk-font`, `govuk-font-size`). The
  homepage hero H1 is scale step 48 (32px mobile, 48px from tablet). The only
  fixed size is the 24px menu-drawer heading, which stays 24px at every width,
  as on GOV.UK.
- Bold is `$govuk-font-weight-bold`. Focus states use `govuk-focused-text` or
  `$govuk-focus-width`, never hand-written yellow values.
- Below tablet, course fact rows stack label over value with 10px between
  facts (5px when side by side from tablet).

### Components and accessibility

#### Table of contents

- `ContentsList` follows the GOV.UK guide contents list: a 16px regular
  `Inhalt` label, then a 16px list with a 7.5px-to-10px gap between items and
  an em-dash prefix in a 25px left gutter. Links use the standard link style;
  the current part is plain text with `aria-current`. Give the nav a specific
  accessible name and 40px (`govuk-!-margin-bottom-8`) space below. Place it
  directly under the page title on long single-page references such as
  `/design-system` (a development-only page: 404 in production, footer link
  hidden there), linking to each section heading's id.

#### Which page template to use

- Homepage: `/`. Use the blue hero, white quick-links section,
  latest-content strip, profile and portrait, next course dates, quiz of the week, and upcoming-trip
  feature row. Do not reuse the section title band or add a redundant primary-nav
  sidebar.
- Section landing: `/kurse`, `/holiday`, `/blog`, `/file`, and `/quiz`. Use the
  full-width light-blue (`#d2e2f1`) breadcrumb and title bands with standard dark
  breadcrumbs and text, a parent breadcrumb, XL title branded as
  "<Bereich> mit Alexander" (e.g. "Quiz mit Alexander"; nav labels stay short),
  and optional concise
  lead in a two-thirds column. Put the collection or task
  list in the white single-column topic-list layout; add related content when
  it helps users reach a useful sibling destination.
- Editorial detail: blog posts, travel entries, and quiz questions under
  `/<collection>/<slug>`. Use the white detail layout, breadcrumbs that stop at
  the collection, a semantic date where available, a two-thirds prose column,
  and a one-third related-links column when relevant.
- Course detail: `/kurse/<slug>`. Use the white detail layout with course
  facts, topics, schedule comparison table, and registration action. Related
  links belong in the sidebar when useful; keep registration in the reading
  content.
- Utility and legal: `/datenschutz`, `/agb`, and other explanatory pages. Use
  the white detail layout with breadcrumbs and a two-thirds reading column.
  Omit the decorative title band and sidebar unless the content needs them.
- Error: not-found and recoverable error pages follow gov.uk's "Page not found"
  (two-thirds column, `govuk-heading-xl` with 40px below, short `govuk-body`
  guidance, and links to the homepage and `/kurse`).
  Recoverable errors keep the same heading and a primary retry button. No title
  band or sidebar.
- Start-page action: course registration is account-first. The `Anmeldung`
  level-two heading is followed by the account block, then one plain
  `govuk-body` sentence offering WhatsApp (number shown as text) and e-mail as
  alternatives; no second button and no sub-heading. Logged out, the block is
  one body sentence plus a green `StartButton` "Online anmelden" (to login,
  returning to `#anmeldung`). Logged in, it is a primary "Jetzt anmelden"
  button, or the green `Angemeldet` tag with a secondary "Abmelden" button.
  The weekly series (`sessionSignup` on `CoursePage`) instead shows a GOV.UK
  checkboxes fieldset, one checkbox per upcoming session (date label, time and
  topic as item hint), "Anmeldung speichern", an inline error and a success
  notification banner. Use `CourseRegistration`, through the `registration`
  prop of `CoursePage`. From the day after the last scheduled session, the
  page replaces the section and the facts-block link with `CourseEnded`: a
  short note that the course is over and a link to current courses.
- Show the e-mail address itself as a `mailto:` link, and the number as
  `0179 4880345`. Use labelled lines: `E-Mail: …`, `WhatsApp: …`.
- Registration appears once per course or upcoming trip page, in the `Anmeldung` section: the
  account start button is the emphasised path, WhatsApp and e-mail are one plain sentence. The
  facts block only links to it, with the text `Online oder per WhatsApp anmelden`.

#### Links

- Link text names the destination and makes sense on its own: `Alle Reisen`,
  never `hier` or `mehr`. Add visually hidden text when a short label repeats.
- Name the organisation when a link leaves the site:
  `Bridge Base Online (BBO)`. Do not add an external-link icon.
- Open links in the same tab. If a new tab is unavoidable, end the link text
  with `(wird in einem neuen Tab geöffnet)` and set `rel="noopener"`.
- Keep GOV.UK's visited colour in body content.

#### Downloads

- The descriptive document title is the link, never the file name. Put type and
  size beneath: `PDF, 998 KB`. For several files, list each as
  `Titel (PDF, 998 KB)`.
- `src/lib/attachments.ts` reads type and size from the file: KB below 1 MB, MB
  from there with up to two decimals. Do not type them into content.

### Component rules

#### Buttons

- Use a button for an action and a link for navigation. `StartButton` is the one
  exception: a link that starts registration.
- One default (green) button per page. Use a secondary button only for a lesser
  action beside it, inside `govuk-button-group`.
- Use a warning button only for a destructive action that is hard to undo, after
  a confirmation step. The site has none today.
- Labels are a verb phrase saying what happens: `Termine anzeigen`,
  `Antwort prüfen`. Never `OK`, `Absenden` or `Hier klicken`.
- Do not use disabled buttons. Let people submit and explain what is missing.

#### Form fields

- Every field has a visible label above it, in sentence case without a colon.
  Never use a placeholder instead.
- A hint is one short sentence, without a full stop or link, connected with
  `aria-describedby`.
- Add a hint, caption, label or other small text only when it says something new.
  Never restate what the label, legend, heading or surrounding text already
  says, such as a "select all that apply" line under a question that asks it.
- Ask only for what is needed. Mark optional fields with `(optional)` in the
  label; do not mark required fields with an asterisk.
- Match the width to the answer with `govuk-input--width-*`. Set
  `autocomplete`, `type="email"` or `type="tel"` where they apply, and
  `inputmode="numeric"` rather than `type="number"`.
- A phone number is a type-to-search country autocomplete (flag, English name
  and dial code, default Germany; matches English or German name, dial code or
  ISO code, and falls back to a native select without JavaScript) beside the
  number without its national 0. Both sit on one row exactly as wide as a
  `width-20` input, at every screen size. The placeholder shows an example
  number in muted text as a format cue, in addition to the label and never
  instead of it.
- Every password field is a GOV.UK password input (`PasswordInput` in
  `AccountForm`): a secondary toggle button beside the input (below it on
  mobile) with a decorative eye icon (`app-password-toggle__icon`, `$app-icon-small`, struck
  through when shown) and the text `Anzeigen` / `Verbergen`; the text, not the
  icon, carries the meaning. It appears only with JavaScript, announces the
  state politely, and the password is hidden again on submit.
- Use radios for one choice from a few, checkboxes for several choices. Group
  them in a fieldset with a legend. Use a select only for long familiar lists,
  such as months.
- Stack radios. Put them inline only for two short options. Preselect an option
  only in filters, never in a question. Small radios are for filters.

#### Validation

- Validate on submit, not while typing. Set `noValidate` and keep the answers.
- Show `ErrorSummary` at the top of `<main>`, above the H1 and below the
  breadcrumbs, by rendering it into `#error-summary-slot` from `PageShell`. Move
  focus to it. Each entry links to its field, or to the first radio of a group.
- Repeat the same message at the field, with a visually hidden `Fehler:` and
  `govuk-form-group--error`. Connect it with `aria-describedby`.
- Keep the messages until the next submit, and prefix the browser title.
- Say how to fix it, calmly and specifically, without a full stop: `Wählen Sie
eine der Antworten A bis D aus, um sie zu prüfen` (quiz; letters follow the
  choices), `Geben Sie Ihre E-Mail-Adresse ein`. Name what to do, never blame.
  Avoid `Fehler` in visible text, `ungültig`, `Pflichtfeld`, `Bitte`.

#### Choosing a message

| Need                                          | Use                                       |
| :-------------------------------------------- | :---------------------------------------- |
| Normal information, including explanations    | Body text under a heading                 |
| A quote, example or aside that must stand out | Inset text, very sparingly                |
| A serious consequence if ignored              | Warning text                              |
| News not about the page itself                | Notification banner                       |
| The result of something just done             | Notification banner, success if it worked |
| A mistake in a form                           | Error summary and error message           |
| A finished transaction, on its own page       | Panel                                     |

- Use at most one notification banner per page. Never use it for validation.
- Quiz list progress: signed-in users see a `govuk-body` line above the list ("Sie haben X von Y Quizfragen beantwortet, Z davon richtig.") and a green `Richtig` or red `Falsch` Tag under each answered quiz title (first answer counts); signed-out users see a one-sentence sign-in link instead.
- The quiz has no Panel: an answer is feedback, not a confirmation page.
- Suit colours apply site-wide: every ♥ and ♦ in rendered text (titles,
  cards, links, Markdown bodies, quiz choices and Erläuterung) is GOV.UK red
  (`govuk-functional-colour(error)`, class `app-suit--red`); ♠ and ♣ keep the
  text colour. Use `<Suits>` (`src/components/content/Suits.tsx`) for strings
  and `renderMarkdown` for bodies; never hard-code a coloured span. The only
  exception is the spade logotype mark. Colour never carries meaning alone:
  the suit symbol itself stays.
- Quiz cards and quiz detail meta show the quiz number (`#1` = oldest
  published quiz, counting up chronologically) in `govuk-body-s`, never the
  date.

#### Empty states

- Use `EmptyState`: plain body text, no inset, illustration or icon.
- Say what is missing and, where useful, give one link or a next step: `Zurzeit
sind keine Reisen geplant.` Never leave a heading without content. For
  filters, say what to change.

#### Tags

- Tags show a status, never a category, count or date. They are not links or
  buttons. Use `Tag`, not raw markup, and only when the status differs between
  items.
- Colour never carries the meaning alone. Use these statuses only:

| Status                                | Colour |
| :------------------------------------ | :----- |
| `Nächster Termin`, `Verfügbar`, `Neu` | Blue   |
| `Richtig`                             | Green  |
| `Falsch`                              | Red    |
| `Vergangen`, `Abgeschlossen`          | Grey   |
| `Admin`                               | Purple |
| `Unbestätigt`                         | Orange |

#### Tables

- Use a table to compare or look up data, never for layout. Use a list when
  there is only one column of real content.
- Give each table a caption. In Markdown, put a heading directly above it.
- Use one header row with `scope="col"`, and row headers with `scope="row"`
  where the first column names the row. Do not merge cells, leave them empty or
  use a row as a subheading: split the table instead. Only the month calendar and
  bidding sequences may have empty cells.
- Split long timetables into one table per day.
- Right-align prices and numbers people compare, with their heading:
  `govuk-table__cell--numeric`, or `--:` in Markdown. Left-align dates and times.
- Wide Markdown tables scroll sideways on mobile. Prefer three columns or fewer.
- The first column of a Markdown table hugs its content and does not wrap
  (`width: 1%`, `nowrap`; below tablet only in two-column tables), so
  consecutive tables align. Keep first-column
  cells short (a time, date or name).

#### Details

- Use Details for information only some visitors need, such as past courses.
  Never hide prices, dates, registration or errors in it.
- The summary says what opens: `Vergangene Reisen anzeigen`.

#### Facts: which pattern

- Course and detail pages: one `contact` block (`CourseFacts`), up to eight
  facts, the label in bold with a colon.
- Course lists: `app-course-facts` rows, the same labels in the same order
  (Termine, Uhrzeit, Format or Ort, Kosten).
- Summary list: facts about one subject in a wider layout, such as the homepage
  offer. Summary card: several subjects of the same kind, or one with an action.
- Order course facts: Format, Termine, Ort, Voraussetzung, Kosten, Zahlung,
  Hinweis, Anmeldung. Leave out facts that do not apply.

#### Images

- Use an image only when it adds something: a person, place or event. No stock
  decoration, text inside images, borders or rounded corners.
- Alt text describes what is visible in one sentence, without `Bild von`, and
  differs for each image. Use `alt=""` for decoration.
- Do not put information only in an image. Put a credit on a `<small>` line
  directly below: `Foto: Name (Lizenz)`.

### Markdown and imagery

- Render generated Markdown inside `.app-prose`, styled with GOV.UK type,
  spacing, links, lists, tables, blockquotes, and responsive images.
- Keep Markdown blockquote borders subtle (1px GOV.UK border colour) so they
  remain distinct from the GOV.UK inset-text callout.
- Keep images responsive and preserve their intrinsic proportions.
- Use GOV.UK spacing and colour tokens for custom layout around official
  components. `surface-background` is `#f4f8fb` in Frontend 6.6.0; borders use
  `$govuk-border-colour` or `govuk-functional-colour(border)`.

### Non-GOV.UK branding restrictions

The domain is `bridge-mit-alexander.de`, not `*.gov.uk`. Never include the Crown or
Coat of Arms SVG, GOV.UK logotype, Crown copyright, Open Government Licence
logo, or GDS Transport font. Use the site name “Bridge mit Alexander” in the
generic header and site copyright only in the footer.

## Account link and forms

- From the GOV.UK tablet breakpoint (641px) the header bar shows one bold
  white text link (`app-nav-header__account`) left of `Menü`. Below tablet it
  is hidden (it overlapped the wordmark at 390px) and the same link appears at
  the top of the Menü drawer (`app-nav-header__drawer-account`, bold 19px,
  1px border below, hidden from tablet). Label: `Einloggen` when logged out, `Mein Konto` when logged in.
- Account pages (`/konto/*`) use plain GOV.UK form patterns only: labels,
  inline error messages and the error summary above the form; no new visual
  patterns. Account pages are `noindex`. No hint lines or small print under
  labels: rules go into the label itself (`Passwort (mindestens 8 Zeichen)`,
  `… (optional)`) or into normal `govuk-body` sentences.
- The form button never gets `disabled`. While the request runs its label
  changes (`Konto wird erstellt …`, `Sie werden eingeloggt …`, default
  `Einen Moment …`) and repeat clicks are ignored (`aria-disabled`).
- Logged-out course signup text links to `Konto erstellen` and carries the
  return target (`?next=<path>#anmeldung`); login and signup forward `next`
  to each other.
- Flash message: after logging in or out, or confirming the e-mail address,
  one success notification banner (`FlashBanner`, in the root layout above
  the page content) shows a single sentence. It is skipped on pages that
  already show their own banner (one banner per page).
- `/konto/bestaetigung` ("check your e-mail"): green confirmation panel, the
  address in bold, numbered steps in body text, a `Keine E-Mail bekommen?`
  level-3 heading with the spam advice, a secondary `E-Mail erneut senden`
  button and a link `Neues Konto erstellen`. No hint text.
- Wording: the account uses `Einloggen` / `Ausloggen` / `Konto erstellen`;
  `Anmelden`, `Anmeldung` and `Abmelden` mean booking or cancelling a course
  or trip only, never logging in or out.
- Admin pages (`/admin/*`, German label `Verwaltung`): white utility layout
  with breadcrumbs `Startseite › Verwaltung › …`, plain GOV.UK tables, summary
  lists, forms and buttons only. Tables may use the full width (`PageShell`
  `width="full"`, with the H1 rendered in the content). One table per event
  with a caption; `Abmelden` is a secondary button per row, deleting a user is a
  warning button on its own confirmation page. Pages are `noindex`, hidden
  (404) from non-admins, and every page and action re-checks the admin role.
- For admins the Menü drawer adds a `Verwaltung` link to the primary list
  (the drawer account line is hidden from tablet up); `/konto` lists it under
  `Weitere Aktionen`. The header bar is unchanged.
