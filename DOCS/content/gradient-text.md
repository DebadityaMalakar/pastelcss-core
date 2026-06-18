# Gradient Text

294 ready-made linear gradient text classes — every combination of two hues from the VIBGYOR palette across 7 shades, plus direction modifiers and a radial option.

---

## Basic usage

```html
<span class="pastel__gradient-text pastel__gradient-text--violet-orange--300">
  Gorgeous gradient text
</span>
```

The class name pattern is:

```
pastel__gradient-text--{from}-{to}--{shade}
```

Where `{from}` and `{to}` are different hues, and `{shade}` is a number from `100` to `700`.

---

## Hue options

| Value | Colour |
|---|---|
| `violet` | Violet |
| `indigo` | Indigo |
| `blue` | Blue |
| `green` | Green |
| `yellow` | Yellow |
| `orange` | Orange |
| `red` | Red |

Every combination of two different hues is available — that is 7 × 6 = 42 pairs, each at 7 shades = **294 classes total**.

---

## Shade guide

Lower shades are lighter and work best on **dark backgrounds**; higher shades are deeper and work better on **light backgrounds**. Shade `300`–`400` is the recommended sweet spot for hero text on white/light surfaces.

```html
<span class="pastel__gradient-text pastel__gradient-text--blue-violet--100">100 — very light</span>
<span class="pastel__gradient-text pastel__gradient-text--blue-violet--200">200</span>
<span class="pastel__gradient-text pastel__gradient-text--blue-violet--300">300 — recommended hero</span>
<span class="pastel__gradient-text pastel__gradient-text--blue-violet--400">400</span>
<span class="pastel__gradient-text pastel__gradient-text--blue-violet--500">500</span>
<span class="pastel__gradient-text pastel__gradient-text--blue-violet--600">600</span>
<span class="pastel__gradient-text pastel__gradient-text--blue-violet--700">700 — deepest</span>
```

---

## Direction modifiers

Default direction is left → right (`90deg`). Override with:

```html
<span class="pastel__gradient-text pastel__gradient-text--violet-blue--300 pastel__gradient-text--to-r">
  Left → Right (default)
</span>

<span class="pastel__gradient-text pastel__gradient-text--violet-blue--300 pastel__gradient-text--to-br">
  Top-left → Bottom-right (135°)
</span>

<span class="pastel__gradient-text pastel__gradient-text--violet-blue--300 pastel__gradient-text--to-b">
  Top → Bottom (180°)
</span>

<span class="pastel__gradient-text pastel__gradient-text--violet-blue--300 pastel__gradient-text--to-tr">
  Bottom-left → Top-right (45°)
</span>

<span class="pastel__gradient-text pastel__gradient-text--violet-blue--300 pastel__gradient-text--radial">
  Radial from centre
</span>
```

| Modifier | Angle / Type |
|---|---|
| `pastel__gradient-text--to-r` | 90° (default) |
| `pastel__gradient-text--to-br` | 135° |
| `pastel__gradient-text--to-b` | 180° |
| `pastel__gradient-text--to-tr` | 45° |
| `pastel__gradient-text--radial` | Radial ellipse |

---

## Custom angle via CSS property

Override the angle on a single instance without a modifier class:

```html
<span class="pastel__gradient-text pastel__gradient-text--orange-violet--400"
      style="--pastel-grad-angle: 200deg">
  Custom angle
</span>
```

---

## Example combinations

```html
<!-- Hero heading — violet to orange, light shade -->
<h1 class="pastel__gradient-text pastel__gradient-text--violet-orange--300 text-3xl font-bold">
  Build beautiful UIs
</h1>

<!-- Subheading — blue to green, medium shade, diagonal -->
<h2 class="pastel__gradient-text pastel__gradient-text--blue-green--400 pastel__gradient-text--to-br text-2xl font-semi">
  Calm, accessible, pastel
</h2>

<!-- Inline accent word -->
<p class="text-lg">
  Designed for
  <span class="pastel__gradient-text pastel__gradient-text--indigo-violet--300 font-semi">
    modern interfaces
  </span>
</p>

<!-- Badge-style label -->
<span class="pastel__gradient-text pastel__gradient-text--yellow-orange--500 font-bold uppercase tracking-wide text-sm">
  New
</span>
```

---

## Display behaviour

`.pastel__gradient-text` sets `display: inline-block` so the element sizes to its content and the gradient clips correctly. Apply it to a `<span>` or any inline container.

On a block-level element (`<h1>`, `<p>`), the gradient will span the full line width. Wrap the text in a `<span>` child if you want the gradient to fit the text width only:

```html
<!-- Gradient spans full line width (usually not what you want for a heading) -->
<h1 class="pastel__gradient-text pastel__gradient-text--violet-blue--300">Heading</h1>

<!-- Gradient fits the text — recommended -->
<h1>
  <span class="pastel__gradient-text pastel__gradient-text--violet-blue--300">Heading</span>
</h1>
```

---

## Accessibility

Gradient text relies on `-webkit-background-clip: text` / `color: transparent`. This is widely supported in modern browsers (Chrome, Firefox, Safari, Edge). It degrades gracefully — if unsupported, the browser renders the element colour instead of transparent, so text remains readable.

Do not use gradient text for body copy — reserve it for display headings, brand accents, and decorative labels where visual impact is the goal.

---

## CSS class reference

| Class | Role |
|---|---|
| `pastel__gradient-text` | Base — required; sets clip and display |
| `pastel__gradient-text--{from}-{to}--{shade}` | Sets the gradient colours |
| `pastel__gradient-text--to-r` | Direction: 90° (default) |
| `pastel__gradient-text--to-br` | Direction: 135° |
| `pastel__gradient-text--to-b` | Direction: 180° |
| `pastel__gradient-text--to-tr` | Direction: 45° |
| `pastel__gradient-text--radial` | Direction: radial ellipse |
| `--pastel-grad-angle` | CSS custom property — inline angle override |
