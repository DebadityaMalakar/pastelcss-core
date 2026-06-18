# Footer

A site-wide footer with a brand column, multi-column link groups, and a bottom bar. Includes a minimal single-row variant for simpler layouts.

---

## Basic usage

```html
<footer class="pastel__footer">
  <div class="pastel__footer__inner">

    <!-- Brand column -->
    <div class="pastel__footer__brand">
      <a class="pastel__footer__logo" href="/">PastelCSS</a>
      <p class="pastel__footer__tagline">A pastel-palette CSS framework.</p>
    </div>

    <!-- Link columns -->
    <div class="pastel__footer__group">
      <span class="pastel__footer__heading">Docs</span>
      <ul class="pastel__footer__list">
        <li><a class="pastel__footer__link" href="/getting-started">Getting Started</a></li>
        <li><a class="pastel__footer__link" href="/themes">Themes</a></li>
        <li><a class="pastel__footer__link" href="/components/button">Components</a></li>
      </ul>
    </div>

    <div class="pastel__footer__group">
      <span class="pastel__footer__heading">Project</span>
      <ul class="pastel__footer__list">
        <li>
          <a class="pastel__footer__link"
             href="https://github.com/lunarcogs/pastelcss"
             target="_blank" rel="noopener noreferrer">
            GitHub ↗
          </a>
        </li>
        <li><a class="pastel__footer__link" href="/changelog">Changelog</a></li>
      </ul>
    </div>
  </div>

  <!-- Bottom bar -->
  <div class="pastel__footer__bottom">
    <span class="pastel__footer__copy">
      © 2026 Debaditya Malakar / Lunar Cogs Studio. MIT licence.
    </span>
  </div>
</footer>
```

---

## Minimal variant

For pages that only need a simple copyright line:

```html
<footer class="pastel__footer pastel__footer--minimal">
  <div class="pastel__footer__inner">
    <span class="pastel__footer__copy">© 2026 Lunar Cogs Studio</span>
    <nav aria-label="Footer links">
      <a class="pastel__footer__link" href="/privacy">Privacy</a>
      <a class="pastel__footer__link" href="/terms">Terms</a>
    </nav>
  </div>
</footer>
```

---

## CSS class reference

| Class | Role |
|---|---|
| `pastel__footer` | Root `<footer>` |
| `pastel__footer--minimal` | Single-row minimal layout |
| `pastel__footer__inner` | Grid container for columns |
| `pastel__footer__brand` | Brand / logo column |
| `pastel__footer__logo` | Logo link |
| `pastel__footer__tagline` | Short tagline under logo |
| `pastel__footer__group` | Link column grouping |
| `pastel__footer__heading` | Non-interactive column heading |
| `pastel__footer__list` | `<ul>` of footer links |
| `pastel__footer__link` | Individual footer `<a>` |
| `pastel__footer__bottom` | Full-width bottom bar |
| `pastel__footer__copy` | Copyright / legal text |
