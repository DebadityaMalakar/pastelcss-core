# Typography Utilities

Single-purpose classes for controlling font family, size, weight, line height, alignment, decoration, and colour. They work on any element — no wrapper required.

---

## Font loading

PastelCSS uses **Inter** (default sans-serif), **Open Sans** (sans fallback), and **KodeMono** (monospace). Load them from Google Fonts in your `<head>`:

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Open+Sans:wght@400;500;600;700&family=KodeMono:wght@400;500;600;700&display=swap">
```

Or self-host with `@font-face` in your project stylesheet.

---

## Font family

```html
<p class="font-sans">Inter · Open Sans · system-ui</p>
<code class="font-mono">KodeMono · JetBrains Mono</code>
```

| Class | Family |
|---|---|
| `font-sans` | Inter, Open Sans, system-ui |
| `font-mono` | KodeMono, JetBrains Mono, monospace |

---

## Size scale

```html
<p class="text-xs">Extra small — 0.75rem</p>
<p class="text-sm">Small — 0.875rem</p>
<p class="text-base">Base — 1rem</p>
<p class="text-md">Medium — 1.0625rem</p>
<p class="text-lg">Large — 1.125rem</p>
<p class="text-xl">XL — 1.25rem</p>
<p class="text-2xl">2XL — 1.5rem</p>
<p class="text-3xl">3XL — 2rem</p>
```

---

## Font weight

```html
<p class="font-normal">Normal (400)</p>
<p class="font-medium">Medium (500)</p>
<p class="font-semi">Semi-bold (600)</p>
<p class="font-bold">Bold (700)</p>
```

---

## Line height

```html
<p class="leading-tight">Tight — 1.2</p>
<p class="leading-snug">Snug — 1.4</p>
<p class="leading-base">Base — 1.6</p>
<p class="leading-loose">Loose — 1.8</p>
```

---

## Text alignment

```html
<p class="text-left">Left</p>
<p class="text-center">Center</p>
<p class="text-right">Right</p>
<p class="text-justify">Justify</p>
```

---

## Transform and decoration

```html
<p class="uppercase">Uppercase text</p>
<p class="lowercase">LOWERCASE TEXT</p>
<p class="capitalize">capitalize every word</p>

<p class="italic">Italic text</p>
<p class="not-italic">Reset to normal</p>

<p class="underline">Underlined</p>
<p class="no-underline">No underline</p>
<p class="line-through">Strikethrough</p>
```

---

## Letter spacing

```html
<p class="tracking-tight">Tight tracking (−0.02em)</p>
<p class="tracking-normal">Normal tracking (0)</p>
<p class="tracking-wide">Wide tracking (0.05em)</p>
<p class="tracking-wider">Wider tracking (0.1em)</p>
<p class="tracking-widest">Widest tracking (0.15em)</p>
```

---

## Overflow and wrapping

```html
<!-- Single-line truncation with ellipsis -->
<p class="truncate" style="max-width: 20ch">This is a long title that will be cut off</p>

<!-- Break long words (URLs, hashes) -->
<p class="break-word">https://example.com/very/long/path/that/might/overflow</p>

<!-- Prevent wrapping -->
<span class="no-wrap">Do not wrap this label</span>
```

---

## Text colour

```html
<p class="text-primary">Primary colour</p>
<p class="text-secondary">Secondary colour</p>
<p class="text-tertiary">Tertiary colour</p>
<p class="text-muted">Muted / de-emphasised</p>
<p class="text-success">Success green</p>
<p class="text-warning">Warning yellow</p>
<p class="text-failure">Failure red</p>
<p class="text-body">Default body colour</p>
```

---

## Tabular numbers

Use `.tabular-nums` in tables and numeric displays to keep digits aligned:

```html
<td class="tabular-nums">1 024 981</td>
```

---

## Heading helpers

`.h1`–`.h6` apply heading styles to any element without changing the DOM heading level. Use them when the visual hierarchy must differ from the document outline:

```html
<!-- Visually an h1, semantically a div -->
<div class="h1">Display heading</div>

<!-- Visually smaller inside a section that already has an h2 -->
<p class="h4">Sub-section label</p>
```

| Class | Size | Weight | Leading |
|---|---|---|---|
| `.h1` | 2rem | bold | tight |
| `.h2` | 1.5rem | bold | tight |
| `.h3` | 1.25rem | semi | snug |
| `.h4` | 1.125rem | semi | snug |
| `.h5` | 1.0625rem | semi | snug |
| `.h6` | 0.875rem | semi | base |

---

## Prose container

`.prose` applies opinionated reading styles to long-form content — docs, articles, changelogs. It constrains the column to `65ch` and styles headings, paragraphs, lists, blockquotes, inline code, and code blocks:

```html
<article class="prose">
  <h1>Getting started</h1>
  <p>Install PastelCSS via GitHub:</p>
  <pre><code>bun add github:DebadityaMalakar/pastelcss-core</code></pre>
  <blockquote>
    <p>Requires Bun ≥ 1.0 or any modern package manager that supports GitHub installs.</p>
  </blockquote>
  <ul>
    <li>SCSS source in <code>src/scss/</code></li>
    <li>Pre-built CSS at <code>dist/pastel.css</code></li>
  </ul>
</article>
```

---

## CSS class reference

| Class | Property |
|---|---|
| `font-sans` | `font-family: Inter, Open Sans, system-ui` |
| `font-mono` | `font-family: KodeMono, JetBrains Mono, monospace` |
| `text-xs` … `text-3xl` | `font-size` scale |
| `font-normal/medium/semi/bold` | `font-weight` |
| `leading-tight/snug/base/loose` | `line-height` |
| `text-left/center/right/justify` | `text-align` |
| `uppercase/lowercase/capitalize` | `text-transform` |
| `italic` / `not-italic` | `font-style` |
| `underline/no-underline/line-through` | `text-decoration` |
| `tracking-tight/normal/wide/wider/widest` | `letter-spacing` |
| `truncate` | overflow hidden + ellipsis |
| `break-word` | `overflow-wrap: break-word` |
| `no-wrap` | `white-space: nowrap` |
| `text-primary/secondary/tertiary/muted/success/warning/failure/body` | `color` |
| `tabular-nums` | `font-variant-numeric: tabular-nums` |
| `.h1` … `.h6` | Heading scale applied to any element |
| `prose` | Opinionated long-form reading styles |
