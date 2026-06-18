import { createSignal } from 'solid-js'
import { A } from '@solidjs/router'

// Theme swatches — one per VIBGYOR hue, using new Catppuccin-depth 300 values
const THEMES = [
  { name: 'violet', label: 'Violet', color: '#C8A8FD' },
  { name: 'indigo', label: 'Indigo', color: '#9DAEFF' },
  { name: 'blue',   label: 'Blue',   color: '#89B8FA' },
  { name: 'green',  label: 'Green',  color: '#79D9AD' },
  { name: 'yellow', label: 'Yellow', color: '#F7D87A' },
  { name: 'orange', label: 'Orange', color: '#F9AA78' },
  { name: 'red',    label: 'Red',    color: '#F58BA8' },
] as const

type ThemeName = typeof THEMES[number]['name']

// Feature cards — icon-wrap uses a raw palette bg per hue to show variety
const FEATURES = [
  {
    icon: '🎨', hue: 'violet', shade: '100',
    title: '7 VIBGYOR Themes',
    body: 'Switch between Violet, Indigo, Blue, Green, Yellow, Orange and Red at runtime — just one data attribute.',
  },
  {
    icon: '♿', hue: 'blue', shade: '100',
    title: 'WCAG AA',
    body: 'Every theme passes ≥4.5:1 contrast in both light and dark mode. Full ARIA on every interactive component.',
  },
  {
    icon: '🌙', hue: 'indigo', shade: '100',
    title: 'Dark Mode',
    body: 'Each of the 7 themes ships with a dark variant — deeply hued dark backgrounds with legible pastel text.',
  },
  {
    icon: '🪄', hue: 'green', shade: '100',
    title: 'Progressive',
    body: 'CSS-only baseline. Add the JS layer only where you need keyboard navigation, ARIA state, or animation.',
  },
  {
    icon: '✦', hue: 'orange', shade: '100',
    title: '294 Gradients',
    body: 'Every colour pair at 7 shades. Apply a gradient to any text with a single utility class.',
  },
  {
    icon: '⚡', hue: 'yellow', shade: '100',
    title: 'Modern Stack',
    body: 'Dart Sass @use modules · esbuild · TypeScript · tree-shakeable ESM · drop-in IIFE shim.',
  },
] as const

// Gradient text samples — cycling VIBGYOR pairs at the 300 hero level
const GRADIENT_SAMPLES = [
  { cls: 'pastel__gradient-text--violet-blue--300',   text: 'Violet to Blue' },
  { cls: 'pastel__gradient-text--orange-red--300',    text: 'Orange to Red' },
  { cls: 'pastel__gradient-text--green-blue--300',    text: 'Green to Blue' },
  { cls: 'pastel__gradient-text--yellow-orange--300', text: 'Yellow to Orange' },
  { cls: 'pastel__gradient-text--indigo-violet--300', text: 'Indigo to Violet' },
  { cls: 'pastel__gradient-text--red-violet--400',    text: 'Red to Violet (400)' },
  { cls: 'pastel__gradient-text--blue-green--500 pastel__gradient-text--to-br', text: 'Blue to Green (500 ↘)' },
]

export default function Home() {
  const [activeTheme, setActiveTheme] = createSignal<ThemeName>('violet')

  function switchTheme(name: ThemeName) {
    setActiveTheme(name)
    const html = document.documentElement
    html.dataset['pastelTheme'] = name
    delete html.dataset['pastelMode']
  }

  return (
    <div>
      {/* ── Hero ─────────────────────────────────────────────────────── */}
      <section class="docs-hero" aria-labelledby="hero-title">
        <h1 id="hero-title" class="docs-hero__title">
          <span
            class="pastel__gradient-text pastel__gradient-text--violet-blue--300"
            aria-label="PastelCSS"
          >
            PastelCSS
          </span>
        </h1>

        <p class="docs-hero__subtitle">
          A pastel-palette CSS framework with optional TypeScript API.<br />
          Seven VIBGYOR themes · Light &amp; Dark · WCAG AA · Progressive enhancement.
        </p>

        <div class="docs-hero__actions">
          <A href="/getting-started" class="pastel__btn pastel__btn--primary pastel__btn--lg pastel__btn--pill">
            Get Started →
          </A>
          <A href="/components/button" class="pastel__btn pastel__btn--ghost pastel__btn--lg pastel__btn--pill">
            Components
          </A>
          <a
            href="https://github.com/DebadityaMalakar/pastelcss-core"
            class="pastel__btn pastel__btn--ghost pastel__btn--lg pastel__btn--pill"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub ↗
          </a>
        </div>

        {/* Theme swatch picker */}
        <div class="docs-hero__swatches" role="group" aria-label="Preview a theme">
          {THEMES.map((t) => (
            <button
              type="button"
              class="docs-hero__swatch"
              style={{ background: t.color }}
              aria-label={`${t.label} theme`}
              aria-pressed={activeTheme() === t.name ? 'true' : 'false'}
              title={t.label}
              onClick={() => switchTheme(t.name)}
            />
          ))}
        </div>
      </section>

      {/* ── Gradient text showcase ────────────────────────────────────── */}
      <section class="docs-gradient-showcase" aria-label="Gradient text examples">
        <p class="docs-gradient-showcase__heading">294 gradient utilities · all VIBGYOR pairs · 7 shades each</p>
        <div class="docs-gradient-showcase__samples" aria-hidden="true">
          {GRADIENT_SAMPLES.map((s) => (
            <span class={`pastel__gradient-text docs-gradient-showcase__line ${s.cls}`}>
              {s.text}
            </span>
          ))}
        </div>
      </section>

      {/* ── Features ─────────────────────────────────────────────────── */}
      <section class="docs-features" aria-labelledby="features-heading">
        <h2 id="features-heading" class="docs-features__heading">Everything you need</h2>
        <div class="docs-features__grid">
          {FEATURES.map((f) => (
            <div class="docs-feature-card">
              <div
                class={`docs-feature-card__icon-wrap pastel__bg--${f.hue}-${f.shade}`}
              >
                <span aria-hidden="true">{f.icon}</span>
              </div>
              <h3 class="docs-feature-card__title">{f.title}</h3>
              <p class="docs-feature-card__body">{f.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Quick start ──────────────────────────────────────────────── */}
      <section class="docs-quickstart" aria-labelledby="quickstart-heading">
        <h2 id="quickstart-heading" class="docs-quickstart__heading">Quick start</h2>

        <p style={{ color: 'var(--pastel-muted)', 'margin-bottom': '1.25rem', 'font-size': '0.9375rem' }}>
          Pre-release — install directly from GitHub. npm publish is planned for v1.0.0 stable.
        </p>

        <div class="docs-quickstart__block">
          <pre><code><span class="docs-quickstart__comment"># Bun (recommended)</span>{'\n'}bun add github:DebadityaMalakar/pastelcss-core{'\n\n'}<span class="docs-quickstart__comment"># npm / pnpm / yarn</span>{'\n'}npm install github:DebadityaMalakar/pastelcss-core</code></pre>
        </div>

        <div class="docs-quickstart__block">
          <pre><code><span class="docs-quickstart__comment">&lt;!-- HTML: set a theme on &lt;html&gt;, link the CSS --&gt;</span>{'\n'}<span class="docs-quickstart__keyword">&lt;html</span> <span class="docs-quickstart__attr">data-pastel-theme</span>=<span style={{ color: 'var(--pastel-success)' }}>"violet"</span><span class="docs-quickstart__keyword">&gt;</span>{'\n'}<span class="docs-quickstart__keyword">&lt;link</span> <span class="docs-quickstart__attr">rel</span>=<span style={{ color: 'var(--pastel-success)' }}>"stylesheet"</span> <span class="docs-quickstart__attr">href</span>=<span style={{ color: 'var(--pastel-success)' }}>"pastel.css"</span> <span class="docs-quickstart__keyword">/&gt;</span>{'\n\n'}<span class="docs-quickstart__comment">&lt;!-- Use components --&gt;</span>{'\n'}<span class="docs-quickstart__keyword">&lt;button</span> <span class="docs-quickstart__attr">class</span>=<span style={{ color: 'var(--pastel-success)' }}>"pastel__btn pastel__btn--primary"</span><span class="docs-quickstart__keyword">&gt;</span>Hello<span class="docs-quickstart__keyword">&lt;/button&gt;</span>{'\n\n'}<span class="docs-quickstart__comment">&lt;!-- Dark mode --&gt;</span>{'\n'}<span class="docs-quickstart__keyword">&lt;html</span> <span class="docs-quickstart__attr">data-pastel-theme</span>=<span style={{ color: 'var(--pastel-success)' }}>"violet"</span> <span class="docs-quickstart__attr">data-pastel-mode</span>=<span style={{ color: 'var(--pastel-success)' }}>"dark"</span><span class="docs-quickstart__keyword">&gt;</span></code></pre>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem', 'flex-wrap': 'wrap', 'margin-top': '1.5rem' }}>
          <A href="/getting-started" class="pastel__btn pastel__btn--primary">
            Full installation guide →
          </A>
          <A href="/themes" class="pastel__btn pastel__btn--ghost">
            Browse themes
          </A>
        </div>
      </section>

    </div>
  )
}
