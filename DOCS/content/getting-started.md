# Getting Started

PastelCSS is a pastel-palette CSS framework with an optional TypeScript API.  
It ships SCSS source, compiled CSS, and a progressive-enhancement JS layer — use as much or as little as you need.

---

## Installation

> `@pastelcss/core` is in pre-release and will be published to npm at v1.0.0 stable. Install from GitHub in the meantime — the package exports are identical to what npm will ship.

```bash
bun add github:DebadityaMalakar/pastelcss-core
```

---

## Usage

### CSS only (recommended starting point)

```html
<link rel="stylesheet" href="node_modules/@pastelcss/core/dist/pastel.css">
```

Or import in your bundler entry:

```ts
import '@pastelcss/core/css'
```

### CSS + JS API (ESM)

```ts
import '@pastelcss/core/css'
import { accordion, alert, button } from '@pastelcss/core'

accordion.init()
alert.init()
button.init()
```

### Auto-init (import side-effect)

```ts
import '@pastelcss/core/css'
import '@pastelcss/core'   // automatically calls init() on DOMContentLoaded
```

### SCSS source (for token overrides)

```scss
// Override any token before importing
@use '@pastelcss/core/src/scss/variables' with (
  $color-primary:    #c8a8fd,
  $color-background: #faf7ff,
  $font-family-sans: 'My Font', sans-serif,
);

@use '@pastelcss/core/src/scss/pastel';
```

Or override at runtime with CSS custom properties (no recompilation needed):

```css
:root {
  --pastel-primary:      #c8a8fd;
  --pastel-primary-dark: #6b30cc;
  --pastel-background:   #faf7ff;
}
```

---

## Page layout shell

Wrap your page in three layout classes for the standard header + sidebar + main + footer structure:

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

The sidebar is `position: sticky` and fills `calc(100vh - var(--pastel-header-height, 3.5rem))` automatically.

---

## Applying a theme

PastelCSS ships seven VIBGYOR pastel themes. Apply one with a `data` attribute or a class:

```html
<!-- Attribute form (recommended) -->
<html data-pastel-theme="violet">

<!-- Class form (useful for scoped theming) -->
<div class="pastel-theme--blue">…</div>
```

Available theme names: `violet` · `indigo` · `blue` · `green` · `yellow` · `orange` · `red`

### Dark mode

```html
<html data-pastel-theme="violet" data-pastel-mode="dark">
```

### Switch at runtime

```ts
// Vanilla
document.documentElement.dataset.pastelTheme = 'green'
document.documentElement.dataset.pastelMode  = 'dark'

// JS API
import PastelCSS from '@pastelcss/core/shim'
PastelCSS.setTheme('orange')
```

Or declaratively:

```html
<button class="pastel__btn pastel__btn--ghost"
        data-pastel-theme-toggle="blue"
        aria-pressed="false">
  Blue theme
</button>
```

---

## Fonts

PastelCSS sets the font-family stack but does not load fonts itself. Add the `<link>` below to `<head>`:

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Open+Sans:wght@400;500;600;700&family=KodeMono:wght@400;500;600;700&display=swap">
```

| Role | Default | Fallback |
|---|---|---|
| Sans-serif | Inter | Open Sans → system-ui |
| Monospace | KodeMono | JetBrains Mono → ui-monospace |

---

## Package exports

| Export | Content |
|---|---|
| `@pastelcss/core` | JS API — named exports + auto-init |
| `@pastelcss/core/css` | `dist/pastel.css` |
| `@pastelcss/core/css/min` | `dist/pastel.min.css` |
| `@pastelcss/core/shim` | `dist/pastel.shim.js` — IIFE, `window.PastelCSS` |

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

## Accessibility

All components target **WCAG 2.1 AA**:

- Every interactive element has a visible `:focus-visible` ring.
- Colour contrast ≥ 4.5 : 1 for normal text across all themes and modes.
- Correct ARIA roles, states, and properties on all interactive components.
- Full keyboard navigation (see each component page for the key map).

---

## Project info

**Package:** `@pastelcss/core`  
**Repository:** [github.com/DebadityaMalakar/pastelcss-core](https://github.com/DebadityaMalakar/pastelcss-core)  
**Author:** Debaditya Malakar / Lunar Cogs Studio  
**License:** MIT
