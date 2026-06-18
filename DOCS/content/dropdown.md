# Dropdown

A keyboard-navigable, accessible select-like widget. Supports grouped options, swatches, type-ahead search, and fires a `pastel:dropdown:change` event on selection.

---

## Basic usage

Wrap everything in a `data-pastel-dropdown` element. The trigger opens/closes the menu; options are `role="option"` list items inside a `role="listbox"` `<ul>`.

```html
<div class="pastel__dropdown" data-pastel-dropdown>
  <button type="button" class="pastel__dropdown__trigger pastel__btn">
    <span class="pastel__dropdown__label">Pick one</span>
  </button>

  <ul class="pastel__dropdown__menu" role="listbox" aria-label="Options" hidden>
    <li class="pastel__dropdown__option" role="option" aria-selected="false" data-value="a">Option A</li>
    <li class="pastel__dropdown__option" role="option" aria-selected="false" data-value="b">Option B</li>
    <li class="pastel__dropdown__option" role="option" aria-selected="false" data-value="c">Option C</li>
  </ul>
</div>
```

---

## With JS auto-init

```html
<script src="dist/pastel.shim.js"></script>
```

Or with the ESM API:

```ts
import { dropdown } from 'pastelcss'
dropdown.init()
```

The JS layer wires:
- Click to open/close
- Outside click to close
- Full keyboard navigation
- Trigger label update on selection
- `pastel:dropdown:change` CustomEvent

---

## Keyboard navigation

| Key | Action |
|---|---|
| `Enter` / `Space` | Open menu or confirm selection |
| `ArrowDown` / `ArrowUp` | Move focus between options |
| `Home` / `End` | Jump to first / last option |
| `Escape` | Close menu, return focus to trigger |
| `Tab` | Close menu |
| Any printable character | Type-ahead: jump to first matching option (500 ms window) |

---

## Grouped options

Use `pastel__dropdown__group-label` and `pastel__dropdown__divider` to group related options:

```html
<ul class="pastel__dropdown__menu" role="listbox" hidden>
  <li class="pastel__dropdown__group-label" role="presentation">Fruits</li>
  <li class="pastel__dropdown__option" role="option" aria-selected="false" data-value="apple">Apple</li>
  <li class="pastel__dropdown__option" role="option" aria-selected="false" data-value="banana">Banana</li>

  <li class="pastel__dropdown__divider" role="separator"></li>

  <li class="pastel__dropdown__group-label" role="presentation">Vegetables</li>
  <li class="pastel__dropdown__option" role="option" aria-selected="false" data-value="carrot">Carrot</li>
</ul>
```

---

## With colour swatches

```html
<li class="pastel__dropdown__option" role="option" aria-selected="false" data-value="violet">
  <span class="pastel__dropdown__option-swatch"
        style="background: #C4B5FD" aria-hidden="true"></span>
  Violet
  <span class="pastel__dropdown__option-check" aria-hidden="true">✓</span>
</li>
```

The check mark is hidden by CSS unless `aria-selected="true"`.

---

## Disabled option

```html
<li class="pastel__dropdown__option" role="option"
    aria-selected="false" aria-disabled="true" data-value="locked">
  Locked option
</li>
```

Disabled options are excluded from keyboard navigation and cannot be selected.

---

## Placement modifiers

| Class | Effect |
|---|---|
| *(default)* | Menu opens below the trigger |
| `pastel__dropdown--up` | Menu opens above the trigger |
| `pastel__dropdown--right` | Menu aligns to the right edge |
| `pastel__dropdown--full` | Menu matches the trigger's width |

```html
<div class="pastel__dropdown pastel__dropdown--up" data-pastel-dropdown>
  ...
</div>
```

---

## Listening for changes

```js
document.querySelector('[data-pastel-dropdown]')
  .addEventListener('pastel:dropdown:change', (e) => {
    console.log(e.detail) // { value: 'banana', label: 'Banana' }
  })
```

---

## CSS class reference

| Class | Role |
|---|---|
| `pastel__dropdown` | Root wrapper (required) |
| `pastel__dropdown--open` | Applied while menu is open (JS-managed) |
| `pastel__dropdown--up` | Open menu above trigger |
| `pastel__dropdown--right` | Right-align menu |
| `pastel__dropdown--full` | Menu width matches trigger |
| `pastel__dropdown__trigger` | Toggle button |
| `pastel__dropdown__label` | Text span inside trigger (JS updates this) |
| `pastel__dropdown__menu` | `<ul role="listbox">` container |
| `pastel__dropdown__option` | `<li role="option">` item |
| `pastel__dropdown__option-swatch` | Colour circle inside an option |
| `pastel__dropdown__option-check` | Checkmark (visible when `aria-selected="true"`) |
| `pastel__dropdown__group-label` | Non-interactive section heading |
| `pastel__dropdown__divider` | Horizontal rule between groups |

---

## JS API

```ts
import { dropdown } from 'pastelcss'

dropdown.init()             // wire all dropdowns on the page
dropdown.init(myContainer)  // wire dropdowns inside a specific element
dropdown.destroy()          // remove all listeners
```

---

## Accessibility notes

- The trigger has `aria-haspopup="listbox"` and `aria-expanded` managed by JS.
- Each option carries `aria-selected`; `aria-disabled` marks non-interactive items.
- `data-pastel-focused` tracks keyboard focus position (`:focus` is on the menu container for screen-reader compat).
- `pastel:dropdown:change` events bubble so you can delegate to a parent.
