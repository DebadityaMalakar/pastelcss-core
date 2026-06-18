# PastelCSS

**v0.1.0 — initial pre-release**

> This is the first public release. The API, class names, and token names are not yet stable and may change before v1.0.0. Pin your dependency to an exact version if you need stability.

A pastel-palette CSS framework with WCAG AA accessibility, 7 VIBGYOR themes (light & dark), and an optional TypeScript API.

**Copyright © 2026 Debaditya Malakar / Lunar Cogs Studio — MIT Licence**

---

## Features

- **7 VIBGYOR themes** — Violet, Indigo, Blue, Green, Yellow, Orange, Red; each with a dark mode
- **WCAG AA** contrast across all theme × mode combinations (≥ 4.5 : 1)
- **Structured token system** — `primary · secondary · tertiary` / `foreground · background · text` / `success · warning · failure` / `inverse · muted · gradient`
- **Progressive enhancement** — all components work CSS-only; the JS layer adds keyboard nav, ARIA state, and animation
- **BEM class names** — `pastel__<component>` namespace, zero global style pollution
- **CSS custom properties** — full runtime theming without recompilation
- **Optional JS/TS API** — tree-shakeable ESM and a drop-in `<script>` shim
- **Dart Sass** `@use` / `@forward` module system

---

## Installation

> **Pre-release:** `@pastelcss/core` will not be published to npm until v1.0.0 stable. Install directly from GitHub in the meantime.

```bash
bun add github:DebadityaMalakar/pastelcss-core
```

Once installed the package exports work exactly as they will on npm:

```ts
import '@pastelcss/core/css'
import { accordion, alert, button } from '@pastelcss/core'
```

```html
<!-- CSS only -->
<link rel="stylesheet" href="node_modules/@pastelcss/core/dist/pastel.css">
<script src="node_modules/@pastelcss/core/dist/pastel.shim.js"></script>
```

**SCSS source (token overrides)**

```scss
@use '@pastelcss/core/src/scss/variables' with (
  $color-primary:    #c8a8fd,
  $color-background: #faf7ff,
);
@use '@pastelcss/core/src/scss/pastel';
```

**Build from source instead**

```bash
git clone https://github.com/DebadityaMalakar/pastelcss-core
cd pastelcss-core
bun install && bun run build
# then bun link / copy dist/ into your project
```

---

## Quick start

```html
<!DOCTYPE html>
<html lang="en" data-pastel-theme="violet">
<head>
  <meta charset="utf-8">
  <!-- Fonts (Inter · Open Sans · KodeMono) -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Open+Sans:wght@400;500;600;700&family=KodeMono:wght@400;500;600;700&display=swap">
  <!-- Framework (adjust path to wherever you placed dist/) -->
  <link rel="stylesheet" href="dist/pastel.css">
</head>
<body class="pastel__page">

  <header class="pastel__header pastel__header--sticky">…</header>

  <div class="pastel__layout">
    <aside class="pastel__sidebar">…</aside>
    <main class="pastel__main">
      <button class="pastel__btn pastel__btn--primary">Hello PastelCSS</button>
    </main>
  </div>

  <footer class="pastel__footer">…</footer>

  <script src="dist/pastel.shim.js"></script>
</body>
</html>
```

---

## Fonts

PastelCSS sets the font stacks but does **not** load fonts itself.

| Role | Primary | Fallback |
|---|---|---|
| Sans-serif | **Inter** | Open Sans → system-ui |
| Monospace | **KodeMono** | JetBrains Mono → ui-monospace |

Load via Google Fonts:

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Open+Sans:wght@400;500;600;700&family=KodeMono:wght@400;500;600;700&display=swap">
```

Or override the SCSS variables before importing the framework:

```scss
$font-family-sans: 'My Custom Font', sans-serif;
$font-family-mono: 'My Mono Font', monospace;
// Adjust path to match your project layout
@use 'path/to/pastelcss/src/scss/pastel';
```

---

## Theming

### Applying a theme

```html
<!-- Whole page -->
<html data-pastel-theme="violet">

<!-- Scoped to a section -->
<div data-pastel-theme="blue">…</div>

<!-- Class form -->
<div class="pastel-theme--green">…</div>
```

Available themes: `violet` · `indigo` · `blue` · `green` · `yellow` · `orange` · `red`

### Dark mode

```html
<html data-pastel-theme="violet" data-pastel-mode="dark">

<!-- Class form -->
<div class="pastel-theme--blue pastel-mode--dark">…</div>
```

### Runtime switching

```ts
// Vanilla JS
document.documentElement.dataset.pastelTheme = 'orange'
document.documentElement.dataset.pastelMode  = 'dark'

// JS API
import PastelCSS from '@pastelcss/core/shim'
PastelCSS.setTheme('green')
PastelCSS.setTheme('blue', document.querySelector('#sidebar'))
```

### Custom theme via SCSS

```scss
@use '@pastelcss/core/src/scss/variables' with (
  $color-primary:    #c8a8fd,
  $color-background: #faf7ff,
  $color-text:       #1f0648,
);
@use '@pastelcss/core/src/scss/pastel';
```

### Override at runtime

```css
:root {
  --pastel-primary:      #c8a8fd;
  --pastel-primary-dark: #6b30cc;
  --pastel-background:   #faf7ff;
}
```

---

## Page layout

Three wrapper classes for the standard header + sidebar + main + footer shell:

```html
<body class="pastel__page">

  <header class="pastel__header pastel__header--sticky">…</header>

  <div class="pastel__layout">
    <aside class="pastel__sidebar">…</aside>
    <main class="pastel__main">…</main>
  </div>

  <footer class="pastel__footer">…</footer>

</body>
```

| Class | Role |
|---|---|
| `pastel__page` | `flex-direction: column; min-height: 100vh` root wrapper |
| `pastel__layout` | Flex row that fills the space between header and footer |
| `pastel__main` | Scrollable content area (`flex: 1`) |

The sidebar is `position: sticky` and fills `calc(100vh - var(--pastel-header-height, 3.5rem))`. Override the header height if your navbar is taller:

```css
:root { --pastel-header-height: 4rem; }
```

---

## Token system

All tokens are CSS custom properties under `--pastel-*`, set in `:root` and overridden per theme.

### Brand

| Token | Default | Purpose |
|---|---|---|
| `--pastel-primary` | `#C8A8FD` | Main interactive colour |
| `--pastel-primary-dark` | `#6B30CC` | Hover / pressed |
| `--pastel-secondary` | `#9DAEFF` | Supporting accent |
| `--pastel-secondary-dark` | `#2840C8` | Secondary hover |
| `--pastel-tertiary` | `#F9AA78` | Third accent / callout |
| `--pastel-tertiary-dark` | `#B4420C` | Tertiary hover |

### Surface

| Token | Default | Purpose |
|---|---|---|
| `--pastel-background` | `#FDFCFF` | Page background |
| `--pastel-surface` | `#FFFFFF` | Card / panel background |
| `--pastel-surface-raised` | `#F4F1FA` | Elevated surface |
| `--pastel-text` | `#17102C` | Body text |
| `--pastel-foreground` | `#1F0648` | Text on coloured / primary surfaces |
| `--pastel-muted` | `#5C5280` | Secondary / subdued text |
| `--pastel-inverse` | `#17102C` | Background for dark inverse sections |

### State

| Token | Default | Purpose |
|---|---|---|
| `--pastel-success` | `#79D9AD` | Positive / confirmation |
| `--pastel-warning` | `#F7D87A` | Caution |
| `--pastel-failure` | `#EC5A83` | Error / destructive |
| `--pastel-info` | `#89B8FA` | Informational |

### Special

| Token | Purpose |
|---|---|
| `--pastel-gradient` | `linear-gradient(135deg, primary, secondary)` |
| `--pastel-gradient-reverse` | Reversed direction |
| `--pastel-header-height` | Sidebar sticky offset — default `3.5rem` |

### Border, radius, shadow, motion

| Token | Values |
|---|---|
| `--pastel-border` / `--pastel-border-focus` | Border colours |
| `--pastel-radius-xs/sm/md/lg/xl/full` | 3px → 9999px |
| `--pastel-shadow-xs/sm/md/lg` / `--pastel-shadow-focus` | Box shadow scale |
| `--pastel-transition-fast/base/slow` | 120ms / 200ms / 320ms |

---

## Components

### Button

```html
<!-- Variants -->
<button class="pastel__btn pastel__btn--primary">Primary</button>
<button class="pastel__btn pastel__btn--secondary">Secondary</button>
<button class="pastel__btn pastel__btn--success">Success</button>
<button class="pastel__btn pastel__btn--warning">Warning</button>
<button class="pastel__btn pastel__btn--failure">Failure</button>
<button class="pastel__btn pastel__btn--ghost">Ghost</button>
<button class="pastel__btn pastel__btn--link">Link</button>

<!-- Sizes: --xs  --sm  (default)  --lg  --xl -->
<button class="pastel__btn pastel__btn--primary pastel__btn--lg">Large</button>

<!-- Shape -->
<button class="pastel__btn pastel__btn--primary pastel__btn--pill">Pill</button>
<button class="pastel__btn pastel__btn--ghost pastel__btn--icon" aria-label="Close">✕</button>

<!-- Loading state -->
<button class="pastel__btn pastel__btn--primary pastel__btn--loading"
        aria-busy="true" aria-label="Saving…">Save</button>

<!-- Group -->
<div class="pastel__btn-group" role="group" aria-label="Alignment">
  <button class="pastel__btn pastel__btn--ghost" aria-pressed="true">Left</button>
  <button class="pastel__btn pastel__btn--ghost" aria-pressed="false">Right</button>
</div>
```

### Card

```html
<div class="pastel__card">
  <img class="pastel__card__image" src="cover.jpg" alt="">
  <div class="pastel__card__body">
    <h3 class="pastel__card__title">Card title</h3>
    <p class="pastel__card__text">Supporting description text.</p>
  </div>
  <div class="pastel__card__footer">
    <button class="pastel__btn pastel__btn--primary pastel__btn--sm">Action</button>
  </div>
</div>

<!-- Grid layout -->
<div class="pastel__card-grid">
  <div class="pastel__card">…</div>
  <div class="pastel__card">…</div>
</div>
```

Modifiers: `--raised` · `--flat` · `--tinted` · `--interactive` · `--horizontal` · `--sm` · `--lg`

### Modal

```html
<div class="pastel__modal-overlay" aria-hidden="true">
  <div class="pastel__modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">

    <div class="pastel__modal__header">
      <h2 class="pastel__modal__title" id="modal-title">Dialog title</h2>
      <button class="pastel__modal__close pastel__btn pastel__btn--ghost pastel__btn--icon"
              aria-label="Close dialog" data-pastel-modal-close>✕</button>
    </div>

    <div class="pastel__modal__body">
      <p>Dialog content.</p>
    </div>

    <div class="pastel__modal__footer">
      <button class="pastel__btn pastel__btn--ghost" data-pastel-modal-close>Cancel</button>
      <button class="pastel__btn pastel__btn--primary">Confirm</button>
    </div>

  </div>
</div>
```

Sizes: `--sm` (24rem) · default (40rem) · `--lg` (56rem) · `--xl` (72rem) · `--full`

### Section

```html
<!-- Content block -->
<section class="pastel__section">
  <div class="pastel__section__inner">
    <span class="pastel__section__subtitle">Overview</span>
    <h2 class="pastel__section__title">Section heading</h2>
    <p class="pastel__section__lead">Supporting paragraph.</p>
  </div>
</section>

<!-- Inverse (dark) variant -->
<section class="pastel__section pastel__section--inverse">…</section>
```

Modifiers: `--sm` · `--lg` · `--tinted` · `--raised` · `--inverse`

### Selection (segmented picker)

```html
<div class="pastel__selection" role="group" aria-label="View mode">
  <button class="pastel__selection__item pastel__selection__item--active"
          aria-pressed="true">List</button>
  <button class="pastel__selection__item" aria-pressed="false">Grid</button>
  <button class="pastel__selection__item" aria-pressed="false">Table</button>
</div>
```

Modifiers: `--sm` · `--lg` · `--full` · `--pill`

### Table

```html
<div class="pastel__table-wrap">
  <table class="pastel__table pastel__table--striped pastel__table--hover">
    <thead>
      <tr>
        <th scope="col">Name</th>
        <th scope="col">Status</th>
        <th scope="col" class="pastel__table__col--num">Amount</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Alice</td>
        <td><span class="pastel__table__badge pastel__table__badge--success">Active</span></td>
        <td class="pastel__table__col--num">$120.00</td>
      </tr>
    </tbody>
  </table>
</div>
```

Table modifiers: `--striped` · `--hover` · `--bordered` · `--compact` · `--relaxed`
Row states: `--active` · `--muted` · `--success` · `--warning` · `--failure`
Badge variants: `--primary` · `--success` · `--warning` · `--failure` · `--info`

### Accordion

```html
<div class="pastel__accordion" data-pastel-accordion>
  <div class="pastel__accordion__item">
    <button class="pastel__accordion__trigger"
            id="acc1-trigger" aria-expanded="false" aria-controls="acc1-panel">
      Question text
    </button>
    <div class="pastel__accordion__panel" id="acc1-panel"
         role="region" aria-labelledby="acc1-trigger" hidden>
      Answer text.
    </div>
  </div>
</div>
```

CSS-only version: replace the outer `<div>` and trigger `<button>` with `<details>` / `<summary>`.

### Alert

```html
<div class="pastel__alert pastel__alert--success" role="status" aria-live="polite" aria-atomic="true">
  <span class="pastel__alert__icon" aria-hidden="true">✓</span>
  <div class="pastel__alert__body">
    <strong class="pastel__alert__title">Saved</strong>
    <p class="pastel__alert__text">Your changes have been saved.</p>
  </div>
  <button class="pastel__alert__dismiss pastel__btn pastel__btn--ghost pastel__btn--icon"
          aria-label="Dismiss alert" data-pastel-dismiss>✕</button>
</div>
```

Variants: `--info` · `--success` · `--warning` · `--failure`
Modifiers: `--banner` · `--outline`

### Navbar

```html
<nav class="pastel__navbar pastel__navbar--sticky pastel__navbar--bordered" aria-label="Site navigation">
  <div class="pastel__navbar__inner">
    <a class="pastel__navbar__brand" href="/">
      <img class="pastel__navbar__logo" src="/logo.svg" alt="">
      <span>PastelCSS</span>
    </a>
    <div class="pastel__navbar__menu" id="navbar-menu">
      <ul class="pastel__navbar__list">
        <li><a class="pastel__navbar__link pastel__navbar__link--active" href="/" aria-current="page">Home</a></li>
        <li><a class="pastel__navbar__link" href="/docs">Docs</a></li>
      </ul>
    </div>
  </div>
</nav>
```

### Sidebar

```html
<aside class="pastel__sidebar" aria-label="Site navigation">
  <nav class="pastel__sidebar__nav">
    <div class="pastel__sidebar__section">
      <span class="pastel__sidebar__heading">Components</span>
      <ul class="pastel__sidebar__list">
        <li><a class="pastel__sidebar__link pastel__sidebar__link--active"
               href="/button" aria-current="page">Button</a></li>
        <li><a class="pastel__sidebar__link" href="/card">Card</a></li>
      </ul>
    </div>
  </nav>
</aside>
```

Modifiers: `--right` · `--floating` · `--collapsed`

### Header (in-page TOC nav)

```html
<header class="pastel__header pastel__header--sticky">
  <div class="pastel__header__inner">
    <a class="pastel__header__brand" href="#top">
      <img class="pastel__header__logo" src="/logo.svg" alt="PastelCSS">
      <span class="pastel__header__brand-name">PastelCSS</span>
    </a>
    <nav class="pastel__header__toc" aria-label="On this page">
      <ul class="pastel__header__toc-list">
        <li><a class="pastel__header__toc-link" href="#usage">Usage</a></li>
        <li><a class="pastel__header__toc-link" href="#api">API</a></li>
      </ul>
    </nav>
    <div class="pastel__header__actions">
      <button class="pastel__btn pastel__btn--ghost pastel__btn--sm">Theme</button>
    </div>
  </div>
</header>
```

### Footer

```html
<footer class="pastel__footer">
  <div class="pastel__footer__inner">
    <div class="pastel__footer__brand">
      <a class="pastel__footer__brand-link" href="/">
        <span class="pastel__footer__brand-name">PastelCSS</span>
      </a>
      <p class="pastel__footer__tagline">A pastel CSS framework.</p>
    </div>
    <div class="pastel__footer__columns">
      <div class="pastel__footer__col">
        <span class="pastel__footer__col-heading">Framework</span>
        <ul class="pastel__footer__links">
          <li><a class="pastel__footer__link" href="/getting-started">Getting started</a></li>
        </ul>
      </div>
    </div>
  </div>
  <div class="pastel__footer__bottom">
    <p class="pastel__footer__legal">© 2026 Debaditya Malakar / Lunar Cogs Studio · MIT License</p>
  </div>
</footer>
```

---

## Typography utilities

```html
<!-- Font families -->
<p class="font-sans">Inter / Open Sans</p>
<code class="font-mono">KodeMono</code>

<!-- Size: text-xs  text-sm  text-base  text-md  text-lg  text-xl  text-2xl  text-3xl -->
<p class="text-sm">Small (14px)</p>
<p class="text-xl">Large (24px)</p>

<!-- Weight: font-normal  font-medium  font-semi  font-bold -->
<p class="font-bold">Bold</p>

<!-- Alignment: text-left  text-center  text-right  text-justify -->
<p class="text-center">Centred</p>

<!-- Color -->
<p class="text-primary">Primary colour</p>
<p class="text-muted">Muted colour</p>
<p class="text-failure">Failure colour</p>

<!-- Heading helpers (no block margins) -->
<div class="h1">Display 1</div>
<div class="h3">Heading 3</div>

<!-- Prose (long-form reading content) -->
<article class="prose">
  <h2>Article heading</h2>
  <p>Paragraph with sensible reading width, blockquote, and code styles.</p>
  <blockquote>A styled blockquote.</blockquote>
  <pre><code>code block</code></pre>
</article>
```

Other utilities: `uppercase` · `lowercase` · `capitalize` · `italic` · `truncate` · `break-word` · `no-wrap` · `underline` · `line-through` · `tracking-wide` · `leading-tight/base/loose` · `tabular-nums`

---

## Spacing & layout utilities

```html
<!-- Margin: m-{n}  mt-  mr-  mb-  ml-  mx-  my- -->
<div class="mt-4 mb-8">…</div>
<div class="mx-auto">horizontally centred</div>

<!-- Padding: p-{n}  pt-  pr-  pb-  pl-  px-  py- -->
<div class="px-6 py-4">…</div>

<!-- Gap -->
<div class="flex gap-4">…</div>

<!-- Max-width -->
<div class="max-w-xl mx-auto">72rem container</div>

<!-- Flex shortcuts -->
<div class="flex items-center justify-between gap-3">…</div>
<div class="flex flex-col gap-2">…</div>

<!-- Radius + shadow -->
<div class="rounded-lg shadow-md">…</div>
```

Scale: `0 1 2 3 4 5 6 8 10 12 16 20 24` → `0 / 4px / 8px / 12px / 16px / 20px / 24px / 32px / 40px / 48px / 64px / 80px / 96px`

---

## JS / TypeScript API

### ESM

```ts
import '@pastelcss/core/css'
import { accordion, alert, button, dropdown, navbar, sidebar } from '@pastelcss/core'

accordion.init()
alert.init()
dropdown.init()

// Scope to a container
accordion.init(document.querySelector('#faq'))

// Tear down
dropdown.destroy()
```

### IIFE shim (`window.PastelCSS`)

```html
<script src="dist/pastel.shim.js"></script>
<script>
  PastelCSS.setTheme('blue')
  PastelCSS.dropdown.init()
  PastelCSS.openSidebar('#sidebar')
</script>
```

### Types

```ts
import type {
  PastelTheme,   // 'violet' | 'indigo' | 'blue' | 'green' | 'yellow' | 'orange' | 'red'
  PastelMode,    // 'light' | 'dark'
  PastelComponent,
} from '@pastelcss/core'
```

---

## Package exports

These exports are available when using the package via `bun link` or a local path dependency. npm publishing is planned for v1.0.0.

| Export | Content |
|---|---|
| `@pastelcss/core` | JS API — named exports + auto-init |
| `@pastelcss/core/css` | `dist/pastel.css` |
| `@pastelcss/core/css/min` | `dist/pastel.min.css` |
| `@pastelcss/core/shim` | `dist/pastel.shim.js` (IIFE, `window.PastelCSS`) |

---

## Build from source

Requires [Bun](https://bun.sh).

```bash
git clone https://github.com/DebadityaMalakar/pastelcss-core
cd pastelcss-core
bun install

bun run build          # compile once → dist/
bun run build:watch    # watch mode

# Docs site (SolidJS + Vite)
bun run docs:dev       # http://localhost:5173
bun run docs:build     # production build
bun run docs:deploy    # build + deploy to Vercel
```

**Output**

| File | Contents |
|---|---|
| `dist/pastel.css` | Full CSS with source map |
| `dist/pastel.min.css` | Minified CSS |
| `dist/pastel.js` | ESM bundle |
| `dist/pastel.shim.js` | Minified IIFE for `<script>` use |

---

## Project structure

```
pastelcss/
├── src/
│   ├── scss/
│   │   ├── _colors.scss          # Raw VIBGYOR pastel palette (50–900 per hue)
│   │   ├── _variables.scss       # Design tokens + :root custom properties
│   │   ├── _tokens.scss          # @forward hub — components @use this
│   │   ├── _themes.scss          # 7 × light + 7 × dark theme overrides
│   │   ├── _reset.scss           # Modern minimal reset
│   │   ├── pastel.scss           # Compiler entry point
│   │   ├── components/
│   │   │   ├── _accordion.scss
│   │   │   ├── _alerts.scss
│   │   │   ├── _background.scss
│   │   │   ├── _button.scss
│   │   │   ├── _card.scss
│   │   │   ├── _dropdown.scss
│   │   │   ├── _footer.scss
│   │   │   ├── _gradient-text.scss
│   │   │   ├── _header.scss
│   │   │   ├── _modal.scss
│   │   │   ├── _navbar.scss
│   │   │   ├── _section.scss
│   │   │   ├── _sidebar.scss     # includes pastel__page / __layout / __main
│   │   │   └── _table.scss
│   │   └── utilities/
│   │       ├── _typography.scss  # Font, size, weight, color, prose classes
│   │       └── _spacing.scss     # Margin, padding, gap, flex, display, shadow
│   └── ts/
│       ├── index.ts
│       ├── shim.ts
│       ├── types.ts
│       └── components/
│           ├── accordion.ts
│           ├── alert.ts
│           ├── button.ts
│           ├── dropdown.ts
│           ├── navbar.ts
│           └── sidebar.ts
├── DOCS/                         # Documentation site (SolidJS + Vite)
│   ├── content/                  # Per-component Markdown source
│   └── src/
├── build.ts
├── package.json
└── README.md
```

---

## Accessibility

- All interactive components meet **WCAG 2.1 AA** (≥ 4.5 : 1 contrast, both themes).
- `aria-expanded`, `aria-current`, `aria-pressed`, `aria-disabled`, `aria-busy` managed by the JS layer.
- Focus trapped in modals; returned to trigger on close.
- All animations respect `prefers-reduced-motion`.
- Keyboard navigation follows the [ARIA Authoring Practices Guide](https://www.w3.org/WAI/ARIA/apg/).

---

## Browser support

| Browser | Minimum |
|---|---|
| Chrome / Edge | 88+ |
| Firefox | 78+ |
| Safari | 14+ |
| Opera | 74+ |

Requires: CSS custom properties · `color-mix()` · `:focus-visible` · `aspect-ratio`.

---

## Licence

[MIT](./LICENSE) — Copyright © 2026 Debaditya Malakar / Lunar Cogs Studio
