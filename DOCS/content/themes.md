# Themes

PastelCSS ships seven themes derived from the VIBGYOR rainbow spectrum, each tuned to a soft pastel palette.  
All text/background contrast pairs meet **WCAG AA (≥ 4.5 : 1)**.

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

Themes override the CSS custom properties defined in `:root`, so switching is instant and requires no page reload.

---

## Theme reference

### Violet (default)

Primary `#C9B1FF` · Text `#2D1054` · Background `#FAF7FF`

```html
<html data-pastel-theme="violet">
```

### Indigo

Primary `#B0B7FF` · Text `#0E1254` · Background `#F5F6FF`

```html
<html data-pastel-theme="indigo">
```

### Blue

Primary `#A8D8EA` · Text `#023240` · Background `#F0F9FF`

```html
<html data-pastel-theme="blue">
```

### Green

Primary `#B5EAD7` · Text `#02342A` · Background `#F0FFF8`

```html
<html data-pastel-theme="green">
```

### Yellow

Primary `#FFF3A3` · Text `#3B2F00` · Background `#FFFFF0`

```html
<html data-pastel-theme="yellow">
```

### Orange

Primary `#FFCBA4` · Text `#4A1A00` · Background `#FFF9F3`

```html
<html data-pastel-theme="orange">
```

### Red

Primary `#FFB3C6` · Text `#4A0019` · Background `#FFF0F4`

```html
<html data-pastel-theme="red">
```

---

## Runtime switching

### Vanilla JS

```js
document.documentElement.dataset.pastelTheme = 'orange'
```

### With the JS API

```ts
import PastelCSS from 'pastelcss/shim'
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
Use `data-pastel-theme-target="<selector>"` to scope which element receives the theme instead of `<html>`.

---

## Custom theme

Override any token between `@use` calls:

```scss
@use 'pastelcss/src/scss/variables' with (
  $color-primary:   #d4b8e0,
  $color-bg:        #fdf8ff,
  $color-text:      #2a1040,
);

@use 'pastelcss/src/scss/pastel';
```

Or override at runtime with CSS custom properties:

```css
:root {
  --pastel-primary:      #d4b8e0;
  --pastel-primary-dark: #9a5fb5;
  --pastel-bg:           #fdf8ff;
  --pastel-text:         #2a1040;
}
```

---

## CSS custom property reference

| Property | Purpose |
|---|---|
| `--pastel-primary` | Main brand / interactive colour |
| `--pastel-primary-dark` | Hover / pressed state |
| `--pastel-secondary` | Supporting accent |
| `--pastel-secondary-dark` | Secondary hover |
| `--pastel-success` | Positive / confirmation |
| `--pastel-warning` | Caution |
| `--pastel-danger` | Destructive / error |
| `--pastel-info` | Informational |
| `--pastel-bg` | Page background |
| `--pastel-surface` | Card / panel background |
| `--pastel-surface-raised` | Elevated surface (dropdown, modal) |
| `--pastel-text` | Body text |
| `--pastel-text-muted` | Secondary text |
| `--pastel-text-on-primary` | Text placed on primary-coloured backgrounds |
| `--pastel-border` | Default border colour |
| `--pastel-border-focus` | Focus ring colour |
| `--pastel-radius-sm/md/lg/full` | Border radius scale |
| `--pastel-shadow-sm/md/focus` | Box shadow scale |
| `--pastel-transition-fast/base` | Transition timing |
