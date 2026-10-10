# CSS architecture (Tailwind v4 + Astro)

## Where things live

- Global tokens live in `src/styles/global.css` (`:root` vars + `@theme`).
- Component `<style>` blocks are Astro-SCOPED: a selector referencing an
  ancestor outside the component (e.g. `.page-content-section .cta-room`
  inside CtaRoom.astro) is rewritten and silently never matches.
  Cross-component rules belong in global.css.

## Specificity & cascade layers

- Scoped component selectors carry an extra attribute selector. A global
  override must beat them — e.g. `main .page-content-section section.cta-room`,
  not a tied-specificity selector that loses on source order (component styles
  inject later).
- Tailwind v4 layering: UNLAYERED styles beat `@layer` styles regardless of
  specificity. Component `<style>` blocks are unlayered, so they reliably
  override utilities — and page-scoped token overrides (e.g. `body.home --page`)
  must live UNLAYERED in global.css, never inside `@layer base` (the layered
  copy loses to utilities).

## Traps

- Global `section { py-12 md:py-20 }` padding (see "Global section-padding
  trap" in DESIGN.md → Layout → Spacing System): article/detail pages must
  reset it with `padding-block: 0` and own their rhythm.

## Theme

- The site always opens in light ivory, like anthropic.com. Dark is strictly
  opt-in via the header toggle (persisted in localStorage). Never reintroduce
  `prefers-color-scheme` auto-darkening in CSS or JS.
