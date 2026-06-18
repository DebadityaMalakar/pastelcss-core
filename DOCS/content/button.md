# Button

Buttons trigger actions. Use `<button>` for actions and `<a href>` for navigation — never swap them.

---

## Basic usage

```html
<button class="pastel__btn pastel__btn--primary">Save</button>
```

---

## Variants

| Class | Description |
|---|---|
| `pastel__btn--primary` | Filled, primary brand colour |
| `pastel__btn--secondary` | Filled, secondary colour |
| `pastel__btn--success` | Filled, success green |
| `pastel__btn--warning` | Filled, warning yellow |
| `pastel__btn--danger` | Filled, danger red |
| `pastel__btn--ghost` | Outlined, transparent background |
| `pastel__btn--link` | Looks like a text link |

```html
<button class="pastel__btn pastel__btn--primary">Primary</button>
<button class="pastel__btn pastel__btn--secondary">Secondary</button>
<button class="pastel__btn pastel__btn--success">Success</button>
<button class="pastel__btn pastel__btn--warning">Warning</button>
<button class="pastel__btn pastel__btn--danger">Danger</button>
<button class="pastel__btn pastel__btn--ghost">Ghost</button>
<button class="pastel__btn pastel__btn--link">Link</button>
```

---

## Sizes

| Class | Size |
|---|---|
| `pastel__btn--xs` | Extra small |
| `pastel__btn--sm` | Small |
| *(default)* | Medium |
| `pastel__btn--lg` | Large |
| `pastel__btn--xl` | Extra large |

```html
<button class="pastel__btn pastel__btn--primary pastel__btn--xs">XS</button>
<button class="pastel__btn pastel__btn--primary pastel__btn--sm">SM</button>
<button class="pastel__btn pastel__btn--primary">MD</button>
<button class="pastel__btn pastel__btn--primary pastel__btn--lg">LG</button>
<button class="pastel__btn pastel__btn--primary pastel__btn--xl">XL</button>
```

---

## Shape modifiers

| Class | Effect |
|---|---|
| `pastel__btn--pill` | Fully rounded (capsule) |
| `pastel__btn--square` | Minimal radius |
| `pastel__btn--icon` | Equal padding on all sides (icon-only) |
| `pastel__btn--full` | Full width |

```html
<button class="pastel__btn pastel__btn--primary pastel__btn--pill">Pill</button>
<button class="pastel__btn pastel__btn--ghost pastel__btn--icon" aria-label="Close">✕</button>
<button class="pastel__btn pastel__btn--primary pastel__btn--full">Full width</button>
```

---

## States

### Disabled

Always combine the `disabled` attribute with `aria-disabled` for full compatibility:

```html
<button class="pastel__btn pastel__btn--primary"
        disabled
        aria-disabled="true">Disabled</button>
```

### Loading

```html
<button class="pastel__btn pastel__btn--primary pastel__btn--loading"
        aria-busy="true"
        aria-label="Saving…">Save</button>
```

The spinning indicator is rendered via `::after` pseudo-element — no extra HTML needed.

### Toggle (aria-pressed)

When the button has a binary on/off state, use `aria-pressed`. The JS API keeps it in sync automatically:

```html
<button class="pastel__btn pastel__btn--ghost"
        aria-pressed="false">
  Mute
</button>
```

```ts
import { button } from 'pastelcss'
button.init() // wires aria-pressed toggling on click
```

---

## Button group

Wrap related buttons in a group:

```html
<div class="pastel__btn-group" role="group" aria-label="Text alignment">
  <button class="pastel__btn pastel__btn--ghost" aria-pressed="true">Left</button>
  <button class="pastel__btn pastel__btn--ghost" aria-pressed="false">Centre</button>
  <button class="pastel__btn pastel__btn--ghost" aria-pressed="false">Right</button>
</div>
```

---

## ARIA reference

| Attribute | When to use |
|---|---|
| `aria-label` | Button has no visible text (icon-only) |
| `aria-pressed="true/false"` | Toggle button |
| `aria-expanded="true/false"` | Button controls a collapsible region |
| `aria-controls="id"` | Button controls another element |
| `aria-busy="true"` | Loading / async operation in progress |
| `aria-disabled="true"` + `disabled` | Disabled state |
| `aria-describedby="id"` | Button has additional description |

---

## CSS class reference

| Class | Role |
|---|---|
| `pastel__btn` | Base button (required) |
| `pastel__btn--{variant}` | Colour variant |
| `pastel__btn--{size}` | Size modifier |
| `pastel__btn--pill` | Fully rounded shape |
| `pastel__btn--square` | Minimal radius shape |
| `pastel__btn--icon` | Square aspect ratio, icon use |
| `pastel__btn--full` | 100% width |
| `pastel__btn--loading` | Shows spinner, disables pointer events |
| `pastel__btn-group` | Wraps a set of related buttons |

---

## JS API

```ts
import { button } from 'pastelcss'

button.init()              // wire all buttons on the page
button.init(myContainer)   // wire buttons inside a specific element
button.destroy()           // remove all listeners
```

The button JS enhancement is optional — all visual states work with CSS alone.
