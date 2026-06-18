# Navbar

A responsive top navigation bar with brand slot, navigation links, and a collapsible mobile menu. Distinct from `Header` — the Navbar links to different pages or external sites, while the Header links to sections within the current page.

---

## Basic usage

```html
<nav class="pastel__navbar" aria-label="Site navigation">
  <div class="pastel__navbar__inner">
    <a class="pastel__navbar__brand" href="/">Brand</a>

    <button class="pastel__navbar__burger" type="button"
            aria-label="Toggle navigation" aria-controls="main-nav"
            aria-expanded="false">
      <span aria-hidden="true"></span>
      <span aria-hidden="true"></span>
      <span aria-hidden="true"></span>
    </button>

    <ul id="main-nav" class="pastel__navbar__list" role="list">
      <li><a class="pastel__navbar__link" href="/about">About</a></li>
      <li><a class="pastel__navbar__link" href="/docs">Docs</a></li>
      <li class="pastel__navbar__item--end">
        <a class="pastel__navbar__link" href="/login">Log in</a>
      </li>
    </ul>
  </div>
</nav>
```

---

## Modifiers

| Class | Effect |
|---|---|
| `pastel__navbar--sticky` | Sticks to the top of the viewport |
| `pastel__navbar--bordered` | Adds a bottom border |
| `pastel__navbar--transparent` | No background (useful over hero images) |

---

## Active link

The JS layer marks `aria-current="page"` on any link whose `href` matches `location.href`. You can also set it manually:

```html
<a class="pastel__navbar__link" href="/docs" aria-current="page">Docs</a>
```

---

## JS API

```ts
import { navbar } from 'pastelcss'

navbar.init()    // wire burger toggle + aria-current
navbar.destroy() // remove listeners
```

---

## CSS class reference

| Class | Role |
|---|---|
| `pastel__navbar` | Root `<nav>` |
| `pastel__navbar__inner` | Flex row container |
| `pastel__navbar__brand` | Logo / brand link |
| `pastel__navbar__burger` | Mobile toggle button (hidden on wide screens) |
| `pastel__navbar__list` | `<ul>` of nav links |
| `pastel__navbar__link` | Individual `<a>` or `<button>` link |
| `pastel__navbar__item--end` | Pushes an item to the trailing edge |
| `pastel__navbar__menu--open` | Applied to `__list` when mobile menu is open |
