# Table

A data table with overflow scrolling, striped rows, hover states, and inline status badges. Wrap every table in `pastel__table-wrap` to get horizontal scroll on small viewports.

---

## Basic usage

```html
<div class="pastel__table-wrap">
  <table class="pastel__table">
    <thead>
      <tr>
        <th>Name</th>
        <th>Role</th>
        <th>Status</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Alice</td>
        <td>Engineer</td>
        <td>Active</td>
      </tr>
      <tr>
        <td>Bob</td>
        <td>Designer</td>
        <td>Active</td>
      </tr>
    </tbody>
  </table>
</div>
```

---

## Modifiers

### Striped rows

```html
<table class="pastel__table pastel__table--striped">…</table>
```

### Hover rows

```html
<table class="pastel__table pastel__table--hover">…</table>
```

### Bordered (inner cell borders)

```html
<table class="pastel__table pastel__table--bordered">…</table>
```

### Compact

```html
<table class="pastel__table pastel__table--compact">…</table>
```

### Relaxed

```html
<table class="pastel__table pastel__table--relaxed">…</table>
```

Modifiers can be combined:

```html
<table class="pastel__table pastel__table--striped pastel__table--hover">…</table>
```

---

## Row states

```html
<tbody>
  <tr class="pastel__table__row--active">
    <td>Selected row</td>
  </tr>
  <tr class="pastel__table__row--muted">
    <td>De-emphasised row</td>
  </tr>
  <tr class="pastel__table__row--success">
    <td>Completed</td>
  </tr>
  <tr class="pastel__table__row--warning">
    <td>Needs attention</td>
  </tr>
  <tr class="pastel__table__row--failure">
    <td>Failed</td>
  </tr>
</tbody>
```

---

## Column alignment helpers

```html
<th class="pastel__table__col--num">Count</th>   <!-- right-aligned, tabular nums -->
<td class="pastel__table__col--num">1 024</td>

<th class="pastel__table__col--center">Rating</th>
<td class="pastel__table__col--center">★★★</td>
```

---

## Inline status badges

Use inside `<td>` cells to show contextual status without a separate component:

```html
<td>
  <span class="pastel__table__badge pastel__table__badge--success">Published</span>
</td>
<td>
  <span class="pastel__table__badge pastel__table__badge--warning">Pending</span>
</td>
<td>
  <span class="pastel__table__badge pastel__table__badge--failure">Rejected</span>
</td>
<td>
  <span class="pastel__table__badge pastel__table__badge--primary">Primary</span>
</td>
<td>
  <span class="pastel__table__badge pastel__table__badge--info">Info</span>
</td>
```

---

## With a footer

```html
<table class="pastel__table pastel__table--striped">
  <thead>
    <tr>
      <th>Item</th>
      <th class="pastel__table__col--num">Qty</th>
      <th class="pastel__table__col--num">Total</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Widget A</td>
      <td class="pastel__table__col--num">3</td>
      <td class="pastel__table__col--num">$30.00</td>
    </tr>
    <tr>
      <td>Widget B</td>
      <td class="pastel__table__col--num">1</td>
      <td class="pastel__table__col--num">$15.00</td>
    </tr>
  </tbody>
  <tfoot>
    <tr>
      <td colspan="2">Total</td>
      <td class="pastel__table__col--num">$45.00</td>
    </tr>
  </tfoot>
</table>
```

---

## Full example

```html
<div class="pastel__table-wrap">
  <table class="pastel__table pastel__table--striped pastel__table--hover">
    <thead>
      <tr>
        <th>Name</th>
        <th>Department</th>
        <th class="pastel__table__col--center">Status</th>
        <th class="pastel__table__col--num">Tasks</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Alice Chen</td>
        <td>Engineering</td>
        <td class="pastel__table__col--center">
          <span class="pastel__table__badge pastel__table__badge--success">Active</span>
        </td>
        <td class="pastel__table__col--num">12</td>
      </tr>
      <tr class="pastel__table__row--warning">
        <td>Bob Tanaka</td>
        <td>Design</td>
        <td class="pastel__table__col--center">
          <span class="pastel__table__badge pastel__table__badge--warning">On leave</span>
        </td>
        <td class="pastel__table__col--num">3</td>
      </tr>
      <tr class="pastel__table__row--muted">
        <td>Carol Smith</td>
        <td>Marketing</td>
        <td class="pastel__table__col--center">
          <span class="pastel__table__badge pastel__table__badge--failure">Inactive</span>
        </td>
        <td class="pastel__table__col--num">0</td>
      </tr>
    </tbody>
  </table>
</div>
```

---

## Accessibility

- Always use `<thead>`, `<tbody>`, `<tfoot>` for proper semantics.
- Use `<th scope="col">` for column headers and `<th scope="row">` for row headers.
- Add `<caption>` when the table's purpose is not clear from surrounding context.
- Row state classes are visual only — pair with text alternatives or `aria-label` if the state carries meaning.
- Numeric columns use `font-variant-numeric: tabular-nums` for aligned digits — no extra markup needed.

---

## CSS class reference

| Class | Element | Role |
|---|---|---|
| `pastel__table-wrap` | Outer `<div>` | Overflow scroll, rounded border |
| `pastel__table` | `<table>` | Required base class |
| `pastel__table--striped` | Table modifier | Zebra striping on `tbody` rows |
| `pastel__table--hover` | Table modifier | Highlight row on hover |
| `pastel__table--bordered` | Table modifier | Inner cell borders |
| `pastel__table--compact` | Table modifier | Reduced cell padding |
| `pastel__table--relaxed` | Table modifier | Increased cell padding |
| `pastel__table__row--active` | `<tr>` | Highlighted / selected row |
| `pastel__table__row--muted` | `<tr>` | De-emphasised row |
| `pastel__table__row--success` | `<tr>` | Success-tinted row |
| `pastel__table__row--warning` | `<tr>` | Warning-tinted row |
| `pastel__table__row--failure` | `<tr>` | Failure-tinted row |
| `pastel__table__col--num` | `<th>` / `<td>` | Right-aligned, tabular numbers |
| `pastel__table__col--center` | `<th>` / `<td>` | Centre-aligned |
| `pastel__table__badge` | `<span>` | Inline status pill |
| `pastel__table__badge--primary` | Badge modifier | Primary colour |
| `pastel__table__badge--success` | Badge modifier | Success colour |
| `pastel__table__badge--warning` | Badge modifier | Warning colour |
| `pastel__table__badge--failure` | Badge modifier | Failure colour |
| `pastel__table__badge--info` | Badge modifier | Info colour |
