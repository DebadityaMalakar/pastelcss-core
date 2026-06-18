# Spacing Utilities

Margin, padding, gap, width, flex, display, position, overflow, border-radius, and shadow helpers — all as single-purpose classes.

---

## Scale

The numeric suffix maps to these values:

| Suffix | Value |
|---|---|
| `0` | 0 |
| `1` | 0.25rem |
| `2` | 0.5rem |
| `3` | 0.75rem |
| `4` | 1rem |
| `5` | 1.25rem |
| `6` | 1.5rem |
| `8` | 2rem |
| `10` | 2.5rem |
| `12` | 3rem |
| `16` | 4rem |
| `20` | 5rem |
| `24` | 6rem |

---

## Margin

```html
<div class="m-4">All sides</div>
<div class="mt-4">Top</div>
<div class="mr-4">Right</div>
<div class="mb-4">Bottom</div>
<div class="ml-4">Left</div>
<div class="mx-4">Horizontal (inline)</div>
<div class="my-4">Vertical (block)</div>
```

### Auto margin

```html
<div class="mx-auto" style="max-width: 40rem">Centred block</div>
<div class="ml-auto">Pushed right</div>
<div class="mt-auto">Pushed to bottom (inside flex column)</div>
```

Available: `m-auto` `mt-auto` `mr-auto` `mb-auto` `ml-auto` `mx-auto` `my-auto`

---

## Padding

```html
<div class="p-4">All sides</div>
<div class="pt-4">Top</div>
<div class="pr-4">Right</div>
<div class="pb-4">Bottom</div>
<div class="pl-4">Left</div>
<div class="px-6">Horizontal</div>
<div class="py-2">Vertical</div>
```

---

## Gap (for flex and grid containers)

```html
<div class="flex gap-4">
  <div>Item</div>
  <div>Item</div>
</div>

<div class="grid gap-x-6 gap-y-4">
  <!-- column gap 1.5rem, row gap 1rem -->
</div>
```

---

## Width and height

```html
<div class="w-full">100% width</div>
<div class="w-auto">Auto width</div>
<div class="h-full">100% height</div>
<div class="h-auto">Auto height</div>
```

### Max-width

```html
<div class="max-w-sm">24rem</div>
<div class="max-w-md">40rem</div>
<div class="max-w-lg">56rem</div>
<div class="max-w-xl">72rem</div>
<div class="max-w-2xl">90rem</div>
<div class="max-w-full">100%</div>
```

---

## Display

```html
<div class="block">Block</div>
<span class="inline">Inline</span>
<span class="inline-block">Inline-block</span>
<div class="flex">Flex container</div>
<div class="inline-flex">Inline flex</div>
<div class="grid">Grid container</div>
<div class="hidden">Hidden (display: none)</div>
```

---

## Flex helpers

### Direction and wrapping

```html
<div class="flex flex-row">Row (default)</div>
<div class="flex flex-col">Column</div>
<div class="flex flex-wrap">Wrap</div>
<div class="flex flex-nowrap">No wrap</div>
```

### Sizing

```html
<div class="flex">
  <div class="flex-1">Grows and shrinks equally</div>
  <div class="flex-auto">Grows/shrinks based on content</div>
  <div class="flex-none">Fixed size, no grow/shrink</div>
  <div class="flex-shrink-0">Never shrinks</div>
</div>
```

### Alignment

```html
<!-- align-items -->
<div class="flex items-start">Top-aligned children</div>
<div class="flex items-center">Vertically centred children</div>
<div class="flex items-end">Bottom-aligned children</div>
<div class="flex items-stretch">Stretch to fill height</div>

<!-- justify-content -->
<div class="flex justify-start">Packed to start</div>
<div class="flex justify-center">Centred</div>
<div class="flex justify-end">Packed to end</div>
<div class="flex justify-between">Space between</div>
<div class="flex justify-around">Space around</div>
```

---

## Position

```html
<div class="relative">Relative</div>
<div class="absolute">Absolute</div>
<div class="fixed">Fixed</div>
<div class="sticky" style="top: 0">Sticky</div>
<div class="static">Static (default)</div>
```

---

## Overflow

```html
<div class="overflow-auto">Scroll when content overflows</div>
<div class="overflow-hidden">Clip overflow</div>
<div class="overflow-scroll">Always show scrollbar</div>
<div class="overflow-visible">Show overflow (default)</div>
```

---

## Border radius

```html
<div class="rounded-none">No radius</div>
<div class="rounded-xs">Extra small</div>
<div class="rounded-sm">Small</div>
<div class="rounded-md">Medium</div>
<div class="rounded-lg">Large</div>
<div class="rounded-xl">XL</div>
<div class="rounded-full">Pill / circle</div>
```

---

## Shadow

```html
<div class="shadow-none">No shadow</div>
<div class="shadow-xs">Hairline lift</div>
<div class="shadow-sm">Subtle card shadow</div>
<div class="shadow-md">Medium elevation</div>
<div class="shadow-lg">High elevation</div>
```

---

## Common combinations

### Centred card

```html
<div class="max-w-md mx-auto p-6 rounded-lg shadow-sm">
  Card content
</div>
```

### Sticky header inside a layout

```html
<header class="pastel__header sticky" style="top: 0; z-index: 100;">…</header>
```

### Equal-gap button row

```html
<div class="flex items-center gap-3">
  <button class="pastel__btn pastel__btn--primary">Save</button>
  <button class="pastel__btn pastel__btn--ghost">Cancel</button>
</div>
```

### Pushed-right action

```html
<div class="flex items-center">
  <h2>Section title</h2>
  <div class="ml-auto">
    <button class="pastel__btn pastel__btn--ghost pastel__btn--sm">Edit</button>
  </div>
</div>
```

---

## CSS class reference

### Margin

`.m-{n}` `.mt-{n}` `.mr-{n}` `.mb-{n}` `.ml-{n}` `.mx-{n}` `.my-{n}` + `-auto` variants

### Padding

`.p-{n}` `.pt-{n}` `.pr-{n}` `.pb-{n}` `.pl-{n}` `.px-{n}` `.py-{n}`

### Gap

`.gap-{n}` `.gap-x-{n}` `.gap-y-{n}`

*n = 0 1 2 3 4 5 6 8 10 12 16 20 24*

| Class | Property |
|---|---|
| `w-full` / `w-auto` | `width` |
| `h-full` / `h-auto` | `height` |
| `max-w-sm/md/lg/xl/2xl/full` | `max-width` |
| `block/inline/inline-block/flex/inline-flex/grid/hidden` | `display` |
| `flex-row/col/wrap/nowrap` | `flex-direction` / `flex-wrap` |
| `flex-1/auto/none` / `flex-shrink-0` | flex sizing |
| `items-start/center/end/stretch` | `align-items` |
| `justify-start/center/end/between/around` | `justify-content` |
| `relative/absolute/fixed/sticky/static` | `position` |
| `overflow-auto/hidden/scroll/visible` | `overflow` |
| `rounded-none/xs/sm/md/lg/xl/full` | `border-radius` |
| `shadow-none/xs/sm/md/lg` | `box-shadow` |
