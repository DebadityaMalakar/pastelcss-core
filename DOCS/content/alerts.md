# Alert

Alerts communicate messages to the user — status updates, confirmations, warnings, and errors.

---

## Basic usage

```html
<div class="pastel__alert pastel__alert--info"
     role="status"
     aria-live="polite"
     aria-atomic="true">
  This is an informational alert.
</div>
```

---

## Variants

| Class | Semantic meaning | Recommended `role` |
|---|---|---|
| `pastel__alert--info` | Informational | `role="status"` |
| `pastel__alert--success` | Positive / confirmation | `role="status"` |
| `pastel__alert--warning` | Caution | `role="status"` |
| `pastel__alert--danger` | Error / destructive | `role="alert"` |

```html
<div class="pastel__alert pastel__alert--info"    role="status" aria-live="polite">Info</div>
<div class="pastel__alert pastel__alert--success" role="status" aria-live="polite">Success</div>
<div class="pastel__alert pastel__alert--warning" role="status" aria-live="polite">Warning</div>
<div class="pastel__alert pastel__alert--danger"  role="alert"  aria-live="assertive">Error</div>
```

---

## With icon, title, and body

```html
<div class="pastel__alert pastel__alert--success"
     role="status"
     aria-live="polite"
     aria-atomic="true">
  <span class="pastel__alert__icon" aria-hidden="true">✓</span>
  <div class="pastel__alert__body">
    <strong class="pastel__alert__title">Changes saved</strong>
    <p class="pastel__alert__text">Your profile has been updated successfully.</p>
  </div>
</div>
```

---

## Dismissible alert

Add a dismiss button with `data-pastel-dismiss`. The JS layer handles the animation and focus management:

```html
<div class="pastel__alert pastel__alert--warning"
     role="status"
     aria-live="polite"
     aria-atomic="true">
  <span class="pastel__alert__icon" aria-hidden="true">⚠</span>
  <div class="pastel__alert__body">
    <strong class="pastel__alert__title">Low storage</strong>
    <p class="pastel__alert__text">You are using 90% of your available storage.</p>
  </div>
  <button class="pastel__alert__dismiss pastel__btn pastel__btn--ghost pastel__btn--icon"
          aria-label="Dismiss alert"
          data-pastel-dismiss>
    <span aria-hidden="true">&#xd7;</span>
  </button>
</div>
```

```ts
import { alert } from 'pastelcss'
alert.init()
```

---

## Auto-dismiss

Set `data-pastel-autodismiss` to a duration in milliseconds:

```html
<div class="pastel__alert pastel__alert--success"
     role="status"
     aria-live="polite"
     data-pastel-autodismiss="4000">
  Saved! This message disappears in 4 seconds.
</div>
```

---

## Banner variant

A full-width alert with no border radius — suitable for page-level notices:

```html
<div class="pastel__alert pastel__alert--danger pastel__alert--banner"
     role="alert"
     aria-live="assertive">
  Site maintenance scheduled for 02:00 UTC.
</div>
```

---

## Outline style

```html
<div class="pastel__alert pastel__alert--info pastel__alert--outline"
     role="status"
     aria-live="polite">
  Outline style — transparent background, coloured border.
</div>
```

---

## Dynamically injecting alerts

When you inject an alert into the DOM after page load, the live region announces it automatically — **no JS call needed** for static content. For a richer API:

```ts
import { alert } from 'pastelcss'

// Wire a newly inserted dismissible alert
alert.init(newAlertElement.parentElement)
```

---

## ARIA reference

| Attribute | Value | When |
|---|---|---|
| `role` | `"alert"` | Urgent messages (errors, failures) — interrupts screen reader |
| `role` | `"status"` | Non-urgent messages (success, info) |
| `aria-live` | `"assertive"` | Paired with `role="alert"` |
| `aria-live` | `"polite"` | Paired with `role="status"` |
| `aria-atomic` | `"true"` | Read the whole alert when updated, not just the changed part |
| `aria-label` on dismiss | `"Dismiss alert"` | Required — the × character has no accessible name |

> Do **not** use `role="alert"` for every alert. Reserve it for genuine errors. Overusing `assertive` live regions is disruptive for screen reader users.

---

## CSS class reference

| Class | Element |
|---|---|
| `pastel__alert` | Root container (required) |
| `pastel__alert--info` | Info variant |
| `pastel__alert--success` | Success variant |
| `pastel__alert--warning` | Warning variant |
| `pastel__alert--danger` | Danger variant |
| `pastel__alert--banner` | Full-width, no radius |
| `pastel__alert--outline` | Border-only, transparent bg |
| `pastel__alert--dismissing` | Added by JS during dismiss animation |
| `pastel__alert__icon` | Leading icon slot |
| `pastel__alert__body` | Text container |
| `pastel__alert__title` | Bold heading inside body |
| `pastel__alert__text` | Paragraph inside body |
| `pastel__alert__dismiss` | Dismiss button |

---

## JS API

```ts
import { alert } from 'pastelcss'

alert.init()                  // wire all dismissible alerts on page
alert.init(container)         // wire within a container
alert.destroy()               // remove all listeners

// Manually dismiss a specific element
import { dismiss } from 'pastelcss/components/alert'
dismiss(document.querySelector('.pastel__alert'), {
  onDismiss: (el) => console.log('removed', el),
})
```
