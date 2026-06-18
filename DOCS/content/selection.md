# Selection

A segmented picker (also called a segmented control) for mutually exclusive choices. Use it as a visual alternative to radio buttons — one option is active at a time.

---

## Basic usage

```html
<div class="pastel__selection" role="group" aria-label="View mode">
  <button class="pastel__selection__item"
          aria-pressed="true">Grid</button>
  <button class="pastel__selection__item"
          aria-pressed="false">List</button>
  <button class="pastel__selection__item"
          aria-pressed="false">Table</button>
</div>
```

JavaScript wires the mutual exclusion:

```ts
import { selection } from '@pastelcss/core'
selection.init()
```

Or handle it manually:

```js
document.querySelectorAll('.pastel__selection').forEach(group => {
  group.addEventListener('click', e => {
    const item = e.target.closest('.pastel__selection__item')
    if (!item) return
    group.querySelectorAll('.pastel__selection__item')
        .forEach(i => i.setAttribute('aria-pressed', 'false'))
    item.setAttribute('aria-pressed', 'true')
  })
})
```

---

## Sizes

```html
<div class="pastel__selection pastel__selection--sm" role="group" aria-label="Size">
  <button class="pastel__selection__item" aria-pressed="true">S</button>
  <button class="pastel__selection__item" aria-pressed="false">M</button>
  <button class="pastel__selection__item" aria-pressed="false">L</button>
</div>

<!-- Default (medium) -->
<div class="pastel__selection" role="group" aria-label="Size">…</div>

<div class="pastel__selection pastel__selection--lg" role="group" aria-label="Size">
  <button class="pastel__selection__item" aria-pressed="true">Small</button>
  <button class="pastel__selection__item" aria-pressed="false">Medium</button>
  <button class="pastel__selection__item" aria-pressed="false">Large</button>
</div>
```

---

## Shape modifiers

### Full width

```html
<div class="pastel__selection pastel__selection--full" role="group" aria-label="Alignment">
  <button class="pastel__selection__item" aria-pressed="true">Left</button>
  <button class="pastel__selection__item" aria-pressed="false">Center</button>
  <button class="pastel__selection__item" aria-pressed="false">Right</button>
  <button class="pastel__selection__item" aria-pressed="false">Justify</button>
</div>
```

### Pill

```html
<div class="pastel__selection pastel__selection--pill" role="group" aria-label="Period">
  <button class="pastel__selection__item" aria-pressed="false">Day</button>
  <button class="pastel__selection__item" aria-pressed="true">Week</button>
  <button class="pastel__selection__item" aria-pressed="false">Month</button>
</div>
```

---

## With icons

```html
<div class="pastel__selection" role="group" aria-label="Layout">
  <button class="pastel__selection__item" aria-pressed="true" aria-label="Grid view">
    <span aria-hidden="true">⊞</span>
  </button>
  <button class="pastel__selection__item" aria-pressed="false" aria-label="List view">
    <span aria-hidden="true">☰</span>
  </button>
</div>
```

---

## With icon and label

```html
<div class="pastel__selection" role="group" aria-label="Theme">
  <button class="pastel__selection__item" aria-pressed="true">
    <span aria-hidden="true">☀</span> Light
  </button>
  <button class="pastel__selection__item" aria-pressed="false">
    <span aria-hidden="true">☾</span> Dark
  </button>
  <button class="pastel__selection__item" aria-pressed="false">
    <span aria-hidden="true">⬡</span> System
  </button>
</div>
```

---

## Pre-selected with no JS

If you can render the initial state server-side, set `aria-pressed="true"` on the correct item and the CSS will style it as active without any JavaScript:

```html
<div class="pastel__selection" role="group" aria-label="Status filter">
  <button class="pastel__selection__item" aria-pressed="false">All</button>
  <button class="pastel__selection__item" aria-pressed="true">Active</button>
  <button class="pastel__selection__item" aria-pressed="false">Archived</button>
</div>
```

---

## Accessibility

- Wrap the group in `role="group"` with an `aria-label` describing what is being selected.
- Use `aria-pressed="true/false"` on each item to communicate the active state to assistive technology.
- When JavaScript changes the active item, update `aria-pressed` on both the newly active and previously active buttons.
- Icon-only items must have `aria-label` on the button itself (not just `aria-hidden` on the icon).
- The picker is keyboard-navigable as standard buttons — Tab moves between focusable items, Enter/Space activates.

---

## CSS class reference

| Class | Element | Role |
|---|---|---|
| `pastel__selection` | Wrapper `<div>` | Required container |
| `pastel__selection--sm` | Modifier | Compact size |
| `pastel__selection--lg` | Modifier | Large size |
| `pastel__selection--full` | Modifier | Stretch to full container width |
| `pastel__selection--pill` | Modifier | Fully rounded outer corners |
| `pastel__selection__item` | `<button>` | Individual option |
| `[aria-pressed="true"]` | Item state | Active / selected styling |
