# Themes

PastelCSS ships seven themes derived from the VIBGYOR rainbow spectrum, each tuned to a soft pastel palette.  
All text/background contrast pairs meet **WCAG AA (≥ 4.5 : 1)** in both light and dark modes.

---

## Applying a theme

```html
<!-- Whole page -->
<html data-pastel-theme="violet">

<!-- Scoped to a section -->
<section data-pastel-theme="blue">…</section>

<!-- Via utility class -->
<div class="pastel-theme--green">…</div>
```

Themes override the CSS custom properties in `:root`, so switching is instant and requires no page reload.

---

## Theme reference

### Violet (default)

Primary `#C8A8FD` · Text `#1F0648` · Background `#FAF7FF`

```html
<html data-pastel-theme="violet">
```

### Indigo

Primary `#9DAEFF` · Text `#060C4A` · Background `#F3F5FF`

```html
<html data-pastel-theme="indigo">
```

### Blue

Primary `#89B8FA` · Text `#031838` · Background `#EEF6FF`

```html
<html data-pastel-theme="blue">
```

### Green

Primary `#79D9AD` · Text `#022214` · Background `#EDFFF8`

```html
<html data-pastel-theme="green">
```

### Yellow

Primary `#F7D87A` · Text `#301C00` · Background `#FFFCF0`

```html
<html data-pastel-theme="yellow">
```

### Orange

Primary `#F9AA78` · Text `#340A00` · Background `#FFF8F2`

```html
<html data-pastel-theme="orange">
```

### Red

Primary `#F58BA8` · Text `#2E000E` · Background `#FFF0F3`

```html
<html data-pastel-theme="red">
```

---

## Dark mode

Add `data-pastel-mode="dark"` alongside the theme attribute:

```html
<html data-pastel-theme="violet" data-pastel-mode="dark">

<!-- Class form -->
<div class="pastel-theme--blue pastel-mode--dark">…</div>
```

---

## Runtime switching

### Vanilla JS

```js
document.documentElement.dataset.pastelTheme = 'orange'
document.documentElement.dataset.pastelMode  = 'dark'
```

### With the JS API

```ts
import PastelCSS from '@pastelcss/core/shim'
PastelCSS.setTheme('green')

// Scope to a specific element
PastelCSS.setTheme('blue', document.querySelector('#sidebar'))
```

### Declarative toggle buttons

Add `data-pastel-theme-toggle` to any button — the JS shim handles the rest:

```html
<button class="pastel__btn pastel__btn--ghost"
        data-pastel-theme-toggle="violet"
        aria-pressed="true">Violet</button>

<button class="pastel__btn pastel__btn--ghost"
        data-pastel-theme-toggle="blue"
        aria-pressed="false">Blue</button>
```

The JS layer sets `aria-pressed="true"` on the active theme button automatically.  
Use `data-pastel-theme-target="<selector>"` to scope which element receives the theme.

---

## Custom theme

Override any token between `@use` calls:

```scss
@use '@pastelcss/core/src/scss/variables' with (
  $color-primary:    #d4b8e0,
  $color-background: #fdf8ff,
  $color-text:       #2a1040,
);

@use '@pastelcss/core/src/scss/pastel';
```

Or override at runtime with CSS custom properties:

```css
:root {
  --pastel-primary:      #d4b8e0;
  --pastel-primary-dark: #9a5fb5;
  --pastel-background:   #fdf8ff;
  --pastel-text:         #2a1040;
}
```

---

## CSS custom property reference

### Brand

| Property | Purpose |
|---|---|
| `--pastel-primary` | Main brand / interactive colour |
| `--pastel-primary-dark` | Hover / pressed state |
| `--pastel-secondary` | Supporting accent |
| `--pastel-secondary-dark` | Secondary hover |
| `--pastel-tertiary` | Third accent / callout colour |
| `--pastel-tertiary-dark` | Tertiary hover |

### Surface

| Property | Purpose |
|---|---|
| `--pastel-background` | Page background |
| `--pastel-surface` | Card / panel background |
| `--pastel-surface-raised` | Elevated surface (dropdown, modal) |
| `--pastel-text` | Body text |
| `--pastel-foreground` | Text placed on coloured / primary backgrounds |
| `--pastel-muted` | Secondary / subdued text |
| `--pastel-inverse` | Background for dark inverse sections |

### State

| Property | Purpose |
|---|---|
| `--pastel-success` | Positive / confirmation |
| `--pastel-warning` | Caution |
| `--pastel-failure` | Destructive / error |
| `--pastel-info` | Informational |

### Special

| Property | Purpose |
|---|---|
| `--pastel-gradient` | `linear-gradient(135deg, primary, secondary)` |
| `--pastel-gradient-reverse` | Reversed gradient |
| `--pastel-header-height` | Sidebar sticky offset (default `3.5rem`) |

### Border, radius, shadow, motion

| Property | Values |
|---|---|
| `--pastel-border` / `--pastel-border-focus` | Border colours |
| `--pastel-radius-xs/sm/md/lg/xl/full` | 3px → 9999px |
| `--pastel-shadow-xs/sm/md/lg` / `--pastel-shadow-focus` | Box shadow scale |
| `--pastel-transition-fast/base/slow` | 120ms / 200ms / 320ms |
