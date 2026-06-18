# Getting Started

PastelCSS is a pastel-palette CSS framework with an optional TypeScript API.  
It ships SCSS source, compiled CSS, and a progressive-enhancement JS layer — use as much or as little as you need.

---

## Installation

```bash
# via bun
bun add pastelcss

# via npm
npm install pastelcss

# via CDN (no build step)
<link rel="stylesheet" href="https://unpkg.com/pastelcss/dist/pastel.css">
<script src="https://unpkg.com/pastelcss/dist/pastel.shim.js"></script>
```

---

## Usage

### CSS only (recommended starting point)

```html
<link rel="stylesheet" href="node_modules/pastelcss/dist/pastel.css">
```

Or import in your bundler entry:

```ts
import 'pastelcss/css'
```

### CSS + JS API (ESM)

```ts
import 'pastelcss/css'
import { accordion, alert, button } from 'pastelcss'

accordion.init()
alert.init()
button.init()
```

### Auto-init (import side-effect)

```ts
import 'pastelcss/css'
import 'pastelcss'      // automatically calls init() on DOMContentLoaded
```

### SCSS source (for customisation)

```scss
// Override tokens before importing
$color-primary: #a8d8ea;
$radius-md: 0.75rem;

@use 'node_modules/pastelcss/src/scss/pastel';
```

---

## Applying a theme

PastelCSS ships seven VIBGYOR pastel themes. Apply one with a `data` attribute or a class:

```html
<!-- attribute form (recommended) -->
<html data-pastel-theme="violet">

<!-- class form (useful for scoped theming) -->
<div class="pastel-theme--blue">...</div>
```

Available theme names: `violet` · `indigo` · `blue` · `green` · `yellow` · `orange` · `red`

Switch themes at runtime:

```ts
import { button } from 'pastelcss'
// via data API
document.documentElement.dataset.pastelTheme = 'green'

// via the JS helper
import PastelCSS from 'pastelcss/shim'
PastelCSS.setTheme('orange')
```

Or declaratively with a theme-toggle button:

```html
<button class="pastel__btn pastel__btn--ghost"
        data-pastel-theme-toggle="blue"
        aria-pressed="false">
  Blue theme
</button>
```

---

## Package exports

| Export | Content |
|---|---|
| `pastelcss` | JS API — named exports + auto-init side-effect |
| `pastelcss/css` | `dist/pastel.css` |
| `pastelcss/css/min` | `dist/pastel.min.css` |
| `pastelcss/shim` | `dist/pastel.shim.js` — IIFE, `window.PastelCSS` |

---

## Browser support

| Browser | Minimum version |
|---|---|
| Chrome / Edge | 80+ |
| Firefox | 75+ |
| Safari | 13.1+ |
| Opera | 67+ |

For IE11 you would need to add a Babel transform step — the shim targets ES2015 which esbuild does not downlevel to ES5.

---

## Accessibility

All components are built to meet **WCAG 2.1 AA**:

- Every interactive element has a visible `:focus-visible` ring.
- Colour contrast meets **4.5 : 1** for normal text in every theme.
- Interactive components expose the correct ARIA roles, states, and properties.
- Keyboard navigation is supported on all interactive components (see each component's doc for the key map).

---

## Project info

**Author:** Debaditya Malakar  
**Organisation:** Lunar Cogs Studio  
**License:** MIT
