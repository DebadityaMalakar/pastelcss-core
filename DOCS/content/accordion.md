# Accordion

An accordion reveals or hides sections of content. PastelCSS provides two implementation paths:

- **CSS-only** — uses native `<details>` / `<summary>`. No JavaScript required.
- **JS-enhanced** — uses `<div>` + ARIA, with animated height transitions and full keyboard support.

---

## CSS-only (native `<details>`)

No JavaScript required. Full open/close works out of the box:

```html
<details class="pastel__accordion">
  <summary class="pastel__accordion__trigger">What is PastelCSS?</summary>
  <div class="pastel__accordion__panel">
    PastelCSS is a pastel-palette CSS framework with an optional TypeScript API.
  </div>
</details>
```

Multiple independent `<details>` elements:

```html
<details class="pastel__accordion">
  <summary class="pastel__accordion__trigger">Section one</summary>
  <div class="pastel__accordion__panel">Content one</div>
</details>

<details class="pastel__accordion">
  <summary class="pastel__accordion__trigger">Section two</summary>
  <div class="pastel__accordion__panel">Content two</div>
</details>
```

---

## JS-enhanced (full ARIA + animation)

Add `data-pastel-accordion` to the container. Each item needs:

- A `<button>` trigger with `aria-expanded` and `aria-controls`
- A panel `<div>` with a matching `id`, `role="region"`, and `aria-labelledby`

```html
<div class="pastel__accordion" data-pastel-accordion>

  <div class="pastel__accordion__item">
    <button class="pastel__accordion__trigger"
            id="acc1-trigger"
            aria-expanded="false"
            aria-controls="acc1-panel">
      What is PastelCSS?
    </button>
    <div class="pastel__accordion__panel"
         id="acc1-panel"
         role="region"
         aria-labelledby="acc1-trigger"
         hidden>
      PastelCSS is a pastel-palette CSS framework with an optional TypeScript API.
    </div>
  </div>

  <div class="pastel__accordion__item">
    <button class="pastel__accordion__trigger"
            id="acc2-trigger"
            aria-expanded="false"
            aria-controls="acc2-panel">
      How do I install it?
    </button>
    <div class="pastel__accordion__panel"
         id="acc2-panel"
         role="region"
         aria-labelledby="acc2-trigger"
         hidden>
      Run <code>bun add github:DebadityaMalakar/pastelcss-core</code>.
    </div>
  </div>

</div>
```

```ts
import { accordion } from '@pastelcss/core'
accordion.init()
```

---

## Modifiers

| Class | Effect |
|---|---|
| `pastel__accordion--joined` | Items share borders, no gap between them |
| `pastel__accordion--flush` | Removes outer border and shadow |
| `pastel__accordion--separate` | *(default)* Items are spaced cards |

```html
<div class="pastel__accordion pastel__accordion--joined" data-pastel-accordion>
  <!-- items -->
</div>
```

---

## Data attributes

| Attribute | Type | Default | Description |
|---|---|---|---|
| `data-pastel-accordion` | flag | — | Marks container for JS init |
| `data-pastel-multiple` | `"true"` | `"false"` | Allow multiple panels open at once |
| `data-pastel-animate` | `"false"` | `"true"` | Disable height animation |

```html
<div class="pastel__accordion" data-pastel-accordion data-pastel-multiple="true">
  <!-- multiple panels can be open simultaneously -->
</div>
```

---

## Keyboard navigation

| Key | Action |
|---|---|
| `Enter` / `Space` | Toggle focused panel |
| `Arrow Down` | Move focus to next trigger |
| `Arrow Up` | Move focus to previous trigger |
| `Home` | Move focus to first trigger |
| `End` | Move focus to last trigger |
| `Escape` | Close focused panel, return focus to trigger |

---

## ARIA reference

| Element | Required attributes |
|---|---|
| Trigger `<button>` | `aria-expanded="true/false"`, `aria-controls="panel-id"`, `id` |
| Panel `<div>` | `id`, `role="region"`, `aria-labelledby="trigger-id"`, `hidden` (when closed) |

> The JS init automatically adds missing `role`, `aria-labelledby`, and `hidden` — but providing them in your HTML is best practice for no-JS fallback.

---

## With a leading icon

```html
<button class="pastel__accordion__trigger" aria-expanded="false" aria-controls="panel-id">
  <span class="pastel__accordion__icon" aria-hidden="true">⚙</span>
  Settings
</button>
```

---

## CSS class reference

| Class | Element |
|---|---|
| `pastel__accordion` | Container |
| `pastel__accordion--joined` | Container modifier — flush joined items |
| `pastel__accordion--flush` | Container modifier — no border/shadow |
| `pastel__accordion__item` | Individual item wrapper |
| `pastel__accordion__trigger` | Click target (button or summary) |
| `pastel__accordion__panel` | Collapsible content area |
| `pastel__accordion__icon` | Optional leading icon in trigger |

---

## JS API

```ts
import { accordion } from '@pastelcss/core'

accordion.init()                                        // init all [data-pastel-accordion] on page
accordion.init(document.querySelector('#faq'))          // init within a container
accordion.destroy()                                     // remove all listeners
accordion.destroy(document.querySelector('#faq'))       // remove listeners within a container
```
