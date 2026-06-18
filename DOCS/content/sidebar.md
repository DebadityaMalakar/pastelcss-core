# Sidebar

A persistent or collapsible side navigation panel. Supports multiple layout modes, section headings, active link highlighting, and an optional backdrop for floating variants.

---

## Basic usage

```html
<aside class="pastel__sidebar" id="docs-sidebar" aria-label="Section navigation">
  <nav class="pastel__sidebar__nav">
    <div class="pastel__sidebar__section">
      <span class="pastel__sidebar__heading">Overview</span>
      <ul class="pastel__sidebar__list">
        <li>
          <a class="pastel__sidebar__link pastel__sidebar__link--active"
             href="/" aria-current="page">Home</a>
        </li>
        <li><a class="pastel__sidebar__link" href="/getting-started">Getting Started</a></li>
      </ul>
    </div>

    <div class="pastel__sidebar__divider"></div>

    <div class="pastel__sidebar__section">
      <span class="pastel__sidebar__heading">Components</span>
      <ul class="pastel__sidebar__list">
        <li>
          <a class="pastel__sidebar__link" href="/components/button">
            <span class="pastel__sidebar__icon" aria-hidden="true">⬡</span>
            Button
          </a>
        </li>
      </ul>
    </div>
  </nav>

  <button class="pastel__sidebar__toggle" type="button"
          aria-controls="docs-sidebar" aria-expanded="true"
          aria-label="Collapse sidebar">‹</button>
</aside>
```

---

## Modifiers

| Class | Effect |
|---|---|
| *(default)* | Left-side fixed-position panel |
| `pastel__sidebar--right` | Right-side panel |
| `pastel__sidebar--floating` | Overlays content; shows backdrop on open |
| `pastel__sidebar--collapsed` | Collapsed state (icon-only or hidden) |

---

## Programmatic control

```ts
import { openSidebar, closeSidebar } from 'pastelcss'

openSidebar('#docs-sidebar')   // selector or Element
closeSidebar('#docs-sidebar')
```

---

## Events

| Event | Fired on |
|---|---|
| `pastel:sidebar:open` | Sidebar element, after opening |
| `pastel:sidebar:close` | Sidebar element, after closing |

---

## JS API

```ts
import { sidebar } from 'pastelcss'

sidebar.init()    // wire all sidebars on the page
sidebar.destroy() // remove listeners
```

---

## CSS class reference

| Class | Role |
|---|---|
| `pastel__sidebar` | Root `<aside>` |
| `pastel__sidebar__nav` | Inner `<nav>` |
| `pastel__sidebar__section` | Logical section grouping |
| `pastel__sidebar__heading` | Non-interactive section label |
| `pastel__sidebar__list` | `<ul>` of links |
| `pastel__sidebar__link` | Individual nav link |
| `pastel__sidebar__link--active` | Highlights current page |
| `pastel__sidebar__icon` | Optional icon before link text |
| `pastel__sidebar__divider` | Horizontal separator |
| `pastel__sidebar__toggle` | Collapse/expand button |
| `pastel__sidebar__backdrop` | Overlay behind floating sidebar |
