# Header

An in-page header component with a table-of-contents (TOC) navigation. Distinct from `Navbar` — Header links jump to sections within the current page using fragment anchors (`#section-id`).

---

## Basic usage

```html
<header class="pastel__header">
  <div class="pastel__header__inner">
    <div class="pastel__header__content">
      <h1 class="pastel__header__title">Page Title</h1>
      <p class="pastel__header__subtitle">Optional subtitle or description text.</p>

      <div class="pastel__header__actions">
        <a class="pastel__btn pastel__btn--primary" href="#get-started">Get Started</a>
        <a class="pastel__btn pastel__btn--ghost" href="#learn-more">Learn More</a>
      </div>
    </div>

    <!-- In-page TOC navigation (fragment links only) -->
    <nav class="pastel__header__toc" aria-label="On this page">
      <ul class="pastel__header__toc-list">
        <li><a class="pastel__header__toc-link" href="#overview">Overview</a></li>
        <li><a class="pastel__header__toc-link" href="#installation">Installation</a></li>
        <li><a class="pastel__header__toc-link" href="#usage">Usage</a></li>
      </ul>
    </nav>
  </div>
</header>
```

---

## Hero variant

For full-bleed marketing headers, add `pastel__header--hero`:

```html
<header class="pastel__header pastel__header--hero">
  ...
</header>
```

---

## CSS class reference

| Class | Role |
|---|---|
| `pastel__header` | Root `<header>` element |
| `pastel__header--hero` | Full-bleed hero with larger padding |
| `pastel__header__inner` | Max-width container |
| `pastel__header__content` | Title, subtitle, and actions wrapper |
| `pastel__header__title` | Primary `<h1>` heading |
| `pastel__header__subtitle` | Descriptive paragraph |
| `pastel__header__actions` | Flex row of CTA buttons/links |
| `pastel__header__toc` | `<nav>` for in-page fragment links |
| `pastel__header__toc-list` | `<ul>` of TOC items |
| `pastel__header__toc-link` | Fragment `<a href="#section">` link |

---

## Note on Header vs Navbar

- **Navbar** (`pastel__navbar`): Links to different pages or external URLs.
- **Header** (`pastel__header`): Fragment anchors (`#id`) that scroll to sections on the same page.

Never put cross-page navigation inside `pastel__header__toc`.
