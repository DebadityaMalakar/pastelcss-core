# Section

A page content block with consistent vertical spacing, optional background tinting, and inner width constraints. Use `pastel__section` to divide a page into semantically distinct content areas.

---

## Basic usage

```html
<section class="pastel__section">
  <div class="pastel__section__inner">
    <h2 class="pastel__section__title">Section heading</h2>
    <p class="pastel__section__lead">A brief description or intro paragraph for this section.</p>
    <!-- section body content -->
  </div>
</section>
```

---

## With subtitle

```html
<section class="pastel__section">
  <div class="pastel__section__inner">
    <p class="pastel__section__subtitle">Features</p>
    <h2 class="pastel__section__title">Everything you need</h2>
    <p class="pastel__section__lead">PastelCSS ships with tokens, themes, components, and utilities out of the box.</p>
  </div>
</section>
```

---

## Size modifiers

```html
<!-- Compact vertical padding -->
<section class="pastel__section pastel__section--sm">
  <div class="pastel__section__inner">…</div>
</section>

<!-- Generous vertical padding -->
<section class="pastel__section pastel__section--lg">
  <div class="pastel__section__inner">…</div>
</section>
```

---

## Background variants

### Tinted

Applies a subtle primary-tinted background — useful for alternating section rows:

```html
<section class="pastel__section pastel__section--tinted">
  <div class="pastel__section__inner">…</div>
</section>
```

### Raised

Adds a soft shadow and slight contrast lift:

```html
<section class="pastel__section pastel__section--raised">
  <div class="pastel__section__inner">…</div>
</section>
```

### Inverse

Uses the inverse colour token — dark background with light text on light themes, and vice versa on dark themes:

```html
<section class="pastel__section pastel__section--inverse">
  <div class="pastel__section__inner">…</div>
</section>
```

---

## Full page example

```html
<main>

  <!-- Hero -->
  <section class="pastel__section pastel__section--lg pastel__section--tinted">
    <div class="pastel__section__inner">
      <p class="pastel__section__subtitle">Introducing v0.1.0</p>
      <h1 class="pastel__section__title">PastelCSS</h1>
      <p class="pastel__section__lead">A pastel-palette CSS framework for calm, accessible interfaces.</p>
      <div class="flex-row gap-3 mt-4">
        <a href="/docs" class="pastel__btn pastel__btn--primary pastel__btn--lg">Read the docs</a>
        <a href="https://github.com/DebadityaMalakar/pastelcss-core"
           class="pastel__btn pastel__btn--ghost pastel__btn--lg">View on GitHub</a>
      </div>
    </div>
  </section>

  <!-- Feature section -->
  <section class="pastel__section">
    <div class="pastel__section__inner">
      <h2 class="pastel__section__title">Features</h2>
      <div class="pastel__card-grid">
        <div class="pastel__card">…</div>
        <div class="pastel__card">…</div>
        <div class="pastel__card">…</div>
      </div>
    </div>
  </section>

  <!-- CTA -->
  <section class="pastel__section pastel__section--inverse">
    <div class="pastel__section__inner">
      <h2 class="pastel__section__title">Get started today</h2>
      <p class="pastel__section__lead">Install in seconds, no build step required.</p>
    </div>
  </section>

</main>
```

---

## CSS class reference

| Class | Element | Role |
|---|---|---|
| `pastel__section` | `<section>` / block element | Required base class |
| `pastel__section--sm` | Modifier | Compact vertical padding |
| `pastel__section--lg` | Modifier | Generous vertical padding |
| `pastel__section--tinted` | Modifier | Primary-tinted background |
| `pastel__section--raised` | Modifier | Soft shadow and contrast lift |
| `pastel__section--inverse` | Modifier | Inverse background colour token |
| `pastel__section__inner` | `<div>` | Max-width container, centred |
| `pastel__section__subtitle` | `<p>` | Small overline label above the title |
| `pastel__section__title` | Heading | Main heading of the section |
| `pastel__section__lead` | `<p>` | Larger intro paragraph |
