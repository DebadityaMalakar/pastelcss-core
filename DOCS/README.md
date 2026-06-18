# PastelCSS Docs

**Framework version: v0.1.0 — initial pre-release**

The documentation site for PastelCSS — a SolidJS + Vite single-page app that renders component reference pages from Markdown source files.

---

## Running locally

From the **repository root** (after `bun install` and `bun run build` to compile the framework first):

```bash
bun run docs:dev       # starts Vite dev server at http://localhost:5173
bun run docs:build     # production build → DOCS/dist/
```

Or directly from inside the `DOCS/` directory:

```bash
cd DOCS
bun install            # first time only
bun run dev
bun run build
```

> The docs site picks up the compiled CSS from `dist/`. Always run `bun run build` at the root before starting the docs dev server if you have changed any SCSS.

---

## Content structure

Documentation pages live under `DOCS/content/` as plain Markdown files.

```
DOCS/
├── content/
│   ├── getting-started.md
│   ├── themes.md
│   ├── accordion.md
│   ├── alerts.md
│   ├── button.md
│   ├── card.md           ← add new component pages here
│   ├── modal.md
│   ├── section.md
│   ├── selection.md
│   └── table.md
└── src/
    ├── App.tsx           # router + layout shell
    ├── pages/            # SolidJS route components
    └── components/       # shared UI (nav, sidebar, code blocks)
```

The router maps `/docs/<slug>` directly to `content/<slug>.md`. Adding a new file to `content/` makes the page available — no router changes needed.

---

## Adding a component page

1. Create `DOCS/content/<component>.md`.
2. Follow the template below.
3. Add the component to the sidebar nav in `DOCS/src/App.tsx` (or equivalent nav config file).

### Component page template

````markdown
# Component name

One-sentence description of what the component does and when to use it.

---

## Basic usage

```html
<!-- Minimal working example -->
<div class="pastel__component">…</div>
```

---

## Variants / modifiers

| Class | Description |
|---|---|
| `pastel__component--primary` | … |
| `pastel__component--sm` | … |

```html
<!-- Example for each variant -->
```

---

## States

Document disabled, loading, active, error states if applicable.

---

## Keyboard navigation

| Key | Action |
|---|---|
| `Enter` / `Space` | … |
| `Escape` | … |

---

## ARIA reference

| Attribute | Element | When to use |
|---|---|---|
| `role="…"` | Root | … |
| `aria-expanded` | Trigger | … |

---

## CSS class reference

| Class | Element | Role |
|---|---|---|
| `pastel__component` | Root | Required base class |
| `pastel__component__body` | Inner | Content container |

---

## JS API

```ts
import { component } from '@pastelcss/core'

component.init()              // wire all instances on the page
component.init(container)     // scope to a container
component.destroy()           // remove listeners
```
````

---

## Token reference

All documentation should use the **current token names**. The table below maps old names (used in some earlier content files) to the new ones.

| Old token | New token |
|---|---|
| `--pastel-bg` | `--pastel-background` |
| `--pastel-text-on-primary` | `--pastel-foreground` |
| `--pastel-text-muted` | `--pastel-muted` |
| `--pastel-danger` | `--pastel-failure` |
| `--pastel-accent` | `--pastel-tertiary` |
| `.pastel__btn--danger` | `.pastel__btn--failure` |
| `.pastel__alert--danger` | `.pastel__alert--failure` |

**New tokens to document where relevant:**

| Token | Purpose |
|---|---|
| `--pastel-tertiary` / `--pastel-tertiary-dark` | Third brand accent |
| `--pastel-inverse` | Dark background for inverse / hero sections |
| `--pastel-muted` | Subdued / secondary text |
| `--pastel-gradient` | `linear-gradient(135deg, primary, secondary)` |
| `--pastel-gradient-reverse` | Reversed gradient |
| `--pastel-header-height` | Sidebar sticky offset (default `3.5rem`) |

---

## Writing style

- **Code first.** Lead with a working HTML example before explaining it.
- **One variant per block.** Don't stack multiple modifier classes in one snippet without explanation.
- **ARIA rationale.** Explain *why* an ARIA attribute is needed, not just that it exists.
- **CSS-only before JS.** If the component works without JavaScript, show that first.
- Use British or American English consistently — don't mix.

---

## Tech stack

| Tool | Role |
|---|---|
| [SolidJS](https://solidjs.com) | UI framework (JSX, reactive) |
| [Vite](https://vitejs.dev) | Dev server + bundler |
| [marked](https://marked.js.org) | Markdown → HTML at build time |
| [Bun](https://bun.sh) | Runtime + package manager |

---

## Content files that need updating

The following content files were written before the v0.1.0 token rename and still reference old names. Update them when editing those pages:

| File | Old references to replace |
|---|---|
| `content/themes.md` | `--pastel-bg` → `--pastel-background`, `--pastel-danger` → `--pastel-failure`, `--pastel-text-muted` → `--pastel-muted`, `--pastel-text-on-primary` → `--pastel-foreground` |
| `content/button.md` | `--danger` variant → `--failure` |
| `content/alerts.md` | `--danger` variant → `--failure` |

---

## Licence

MIT © 2026 Debaditya Malakar / Lunar Cogs Studio
