# Card

A contained surface for grouping related content — image, heading, body text, and actions.

---

## Basic usage

```html
<div class="pastel__card">
  <div class="pastel__card__body">
    <h3 class="pastel__card__title">Card title</h3>
    <p class="pastel__card__text">Supporting description text goes here.</p>
  </div>
</div>
```

---

## Full card

```html
<div class="pastel__card">
  <img class="pastel__card__image" src="cover.jpg" alt="Cover image">
  <div class="pastel__card__header">
    <span class="pastel__card__badge">New</span>
  </div>
  <div class="pastel__card__body">
    <h3 class="pastel__card__title">Card title</h3>
    <p class="pastel__card__text">Supporting description text goes here.</p>
  </div>
  <div class="pastel__card__footer">
    <button class="pastel__btn pastel__btn--primary pastel__btn--sm">Action</button>
    <button class="pastel__btn pastel__btn--ghost pastel__btn--sm">Cancel</button>
  </div>
</div>
```

---

## Card grid

Use `pastel__card-grid` for a responsive auto-fill grid, or `pastel__card-group` for a flex row:

```html
<!-- Responsive grid (min 16rem per card) -->
<div class="pastel__card-grid">
  <div class="pastel__card">…</div>
  <div class="pastel__card">…</div>
  <div class="pastel__card">…</div>
</div>

<!-- Flex row -->
<div class="pastel__card-group">
  <div class="pastel__card">…</div>
  <div class="pastel__card">…</div>
</div>
```

---

## Variants

### Raised

```html
<div class="pastel__card pastel__card--raised">…</div>
```

### Flat (no border, no shadow)

```html
<div class="pastel__card pastel__card--flat">…</div>
```

### Tinted

```html
<div class="pastel__card pastel__card--tinted">…</div>
```

### Interactive (hover lift)

```html
<div class="pastel__card pastel__card--interactive">…</div>
```

Pair with a wrapping `<a>` or add `tabindex="0"` + keyboard handling for full accessibility.

### Horizontal (image left, content right)

```html
<div class="pastel__card pastel__card--horizontal">
  <img class="pastel__card__image" src="thumb.jpg" alt="">
  <div class="pastel__card__body">
    <h3 class="pastel__card__title">Horizontal card</h3>
    <p class="pastel__card__text">Image is fixed width on the left.</p>
  </div>
</div>
```

### Size modifiers

```html
<div class="pastel__card pastel__card--sm">…</div>
<div class="pastel__card pastel__card--lg">…</div>
```

---

## CSS class reference

| Class | Element | Role |
|---|---|---|
| `pastel__card` | Root | Required base class |
| `pastel__card--raised` | Root modifier | Stronger shadow |
| `pastel__card--flat` | Root modifier | No border or shadow |
| `pastel__card--tinted` | Root modifier | Primary-tinted background |
| `pastel__card--interactive` | Root modifier | Hover lift animation |
| `pastel__card--horizontal` | Root modifier | Row layout (image + content) |
| `pastel__card--sm` | Root modifier | Compact padding |
| `pastel__card--lg` | Root modifier | Generous padding |
| `pastel__card__image` | `<img>` | Cover image (max-height 14rem) |
| `pastel__card__header` | `<div>` | Above body — badges, tags |
| `pastel__card__body` | `<div>` | Main content area |
| `pastel__card__title` | Heading | Card title |
| `pastel__card__text` | `<p>` | Description / body copy |
| `pastel__card__badge` | `<span>` | Pill label inside header |
| `pastel__card__footer` | `<div>` | Below body — actions |
| `pastel__card-grid` | Wrapper | Responsive auto-fill grid |
| `pastel__card-group` | Wrapper | Flex row group |
