# Modal

A focus-trapped dialog overlay for confirmations, forms, and detail views. Requires JavaScript to open and close.

---

## Basic usage

```html
<!-- Overlay (hidden by default) -->
<div class="pastel__modal-overlay" aria-hidden="true" data-pastel-modal-overlay>

  <div class="pastel__modal"
       role="dialog"
       aria-modal="true"
       aria-labelledby="modal-title"
       tabindex="-1">

    <div class="pastel__modal__header">
      <h2 class="pastel__modal__title" id="modal-title">Dialog title</h2>
      <button class="pastel__modal__close pastel__btn pastel__btn--ghost pastel__btn--icon"
              aria-label="Close dialog"
              data-pastel-modal-close>
        <span aria-hidden="true">&#xd7;</span>
      </button>
    </div>

    <div class="pastel__modal__body">
      <p>Dialog content goes here.</p>
    </div>

    <div class="pastel__modal__footer">
      <button class="pastel__btn pastel__btn--ghost" data-pastel-modal-close>Cancel</button>
      <button class="pastel__btn pastel__btn--primary">Confirm</button>
    </div>

  </div>
</div>

<!-- Trigger button -->
<button class="pastel__btn pastel__btn--primary"
        aria-haspopup="dialog"
        aria-controls="my-modal">
  Open dialog
</button>
```

### Opening and closing (vanilla JS)

```js
const overlay = document.querySelector('.pastel__modal-overlay')

// Open
overlay.setAttribute('aria-hidden', 'false')
overlay.querySelector('.pastel__modal').focus()

// Close
overlay.setAttribute('aria-hidden', 'true')
triggerButton.focus() // return focus to the trigger
```

---

## Sizes

```html
<div class="pastel__modal pastel__modal--sm">…</div>   <!-- 24rem -->
<div class="pastel__modal">…</div>                      <!-- 40rem (default) -->
<div class="pastel__modal pastel__modal--lg">…</div>   <!-- 56rem -->
<div class="pastel__modal pastel__modal--xl">…</div>   <!-- 72rem -->
<div class="pastel__modal pastel__modal--full">…</div> <!-- viewport minus safe-area -->
```

---

## Modal without a footer

```html
<div class="pastel__modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
  <div class="pastel__modal__header">
    <h2 class="pastel__modal__title" id="modal-title">Details</h2>
    <button class="pastel__modal__close pastel__btn pastel__btn--ghost pastel__btn--icon"
            aria-label="Close" data-pastel-modal-close>✕</button>
  </div>
  <div class="pastel__modal__body">
    <p>Content without an action footer.</p>
  </div>
</div>
```

---

## Accessibility

- Set `aria-hidden="true"` on the overlay when closed; switch to `"false"` when open.
- Move focus into the dialog (`tabindex="-1"` on `.pastel__modal`, then `.focus()`).
- Trap focus within the dialog while it is open — Tab/Shift+Tab must not escape.
- On close, return focus to the element that triggered the dialog.
- Pressing `Escape` should close the dialog.
- `aria-modal="true"` tells assistive technology to treat the dialog as a modal layer.

---

## ARIA reference

| Attribute | Element | Value |
|---|---|---|
| `role="dialog"` | `.pastel__modal` | Required |
| `aria-modal="true"` | `.pastel__modal` | Required |
| `aria-labelledby` | `.pastel__modal` | Points to `.pastel__modal__title` id |
| `aria-hidden` | `.pastel__modal-overlay` | `"true"` closed · `"false"` open |
| `tabindex="-1"` | `.pastel__modal` | Allows programmatic focus |
| `aria-haspopup="dialog"` | Trigger button | Signals a dialog will open |
| `aria-label="Close dialog"` | Close button | Required — icon has no text |

---

## CSS class reference

| Class | Element | Role |
|---|---|---|
| `pastel__modal-overlay` | Outer `<div>` | Fixed backdrop; toggled via `aria-hidden` |
| `pastel__modal-overlay--open` | Overlay modifier | Alternative to `aria-hidden="false"` |
| `pastel__modal` | `<div role="dialog">` | Dialog panel |
| `pastel__modal--sm/lg/xl/full` | Modal modifier | Width preset |
| `pastel__modal__header` | `<div>` | Title row with close button |
| `pastel__modal__title` | Heading | Dialog label (`aria-labelledby` target) |
| `pastel__modal__close` | `<button>` | Dismiss trigger |
| `pastel__modal__body` | `<div>` | Scrollable content area |
| `pastel__modal__footer` | `<div>` | Action buttons row |
