import { createSignal, onMount } from 'solid-js'

const THEMES = ['violet', 'indigo', 'blue', 'green', 'yellow', 'orange', 'red'] as const
type Theme = typeof THEMES[number]
type Mode  = 'light' | 'dark'

// Swatch colours per theme (pastel-300 for light, deeper bg for dark)
const SWATCH: Record<Theme, { light: string; dark: string }> = {
  violet: { light: '#C8A8FD', dark: '#0F0620' },
  indigo: { light: '#9DAEFF', dark: '#07082A' },
  blue:   { light: '#89B8FA', dark: '#030D1A' },
  green:  { light: '#79D9AD', dark: '#030F08' },
  yellow: { light: '#F7D87A', dark: '#131000' },
  orange: { light: '#F9AA78', dark: '#130700' },
  red:    { light: '#F58BA8', dark: '#130008' },
}

type ThemeMode = { theme: Theme; mode: Mode }

export default function DocsNavbar() {
  const [current, setCurrent] = createSignal<ThemeMode>({ theme: 'violet', mode: 'light' })
  const [menuOpen, setMenuOpen] = createSignal(false)
  let wrapperRef: HTMLDivElement | undefined

  function apply(theme: Theme, mode: Mode) {
    setCurrent({ theme, mode })
    setMenuOpen(false)
    const html = document.documentElement
    html.dataset['pastelTheme'] = theme
    if (mode === 'dark') {
      html.dataset['pastelMode'] = 'dark'
    } else {
      delete html.dataset['pastelMode']
    }
  }

  function toggleMenu() {
    setMenuOpen((o) => !o)
  }

  // Close on outside click
  onMount(() => {
    function onDocClick(e: MouseEvent) {
      if (wrapperRef && !wrapperRef.contains(e.target as Node)) {
        setMenuOpen(false)
      }
    }
    document.addEventListener('click', onDocClick)
    return () => document.removeEventListener('click', onDocClick)
  })

  // Keyboard handler on the menu
  function onMenuKeyDown(e: KeyboardEvent) {
    if (e.key === 'Escape') { setMenuOpen(false) }
  }

  const label = () => {
    const { theme, mode } = current()
    return `${theme[0]!.toUpperCase()}${theme.slice(1)} ${mode === 'dark' ? '(Dark)' : ''}`
  }

  return (
    <nav class="pastel__navbar pastel__navbar--sticky pastel__navbar--bordered"
         aria-label="Site navigation">
      <div class="pastel__navbar__inner">

        <a class="pastel__navbar__brand" href="/">
          <span style={{ 'font-size': '1.4rem' }} aria-hidden="true">🎨</span>
          <span>PastelCSS</span>
        </a>

        {/* Mobile burger */}
        <button class="pastel__navbar__burger"
                type="button"
                aria-label="Toggle navigation menu"
                aria-controls="docs-nav-menu"
                aria-expanded="false">
          <span aria-hidden="true"></span>
          <span aria-hidden="true"></span>
          <span aria-hidden="true"></span>
        </button>

        <ul id="docs-nav-menu" class="pastel__navbar__list" role="list">
          <li><a class="pastel__navbar__link" href="/getting-started">Getting Started</a></li>
          <li><a class="pastel__navbar__link" href="/themes">Themes</a></li>
          <li><a class="pastel__navbar__link" href="/components/accordion">Components</a></li>
          <li><a class="pastel__navbar__link" href="/utilities/spacing">Utilities</a></li>
          <li class="pastel__navbar__item--end">
            <a class="pastel__navbar__link"
               href="https://github.com/DebadityaMalakar/pastelcss-core"
               target="_blank"
               rel="noopener noreferrer">
              GitHub <span aria-hidden="true">↗</span>
            </a>
          </li>
        </ul>

        {/* Theme + mode picker dropdown */}
        <div
          ref={wrapperRef}
          class={`pastel__dropdown${menuOpen() ? ' pastel__dropdown--open' : ''}`}
          data-pastel-dropdown
          style={{ 'min-width': '11rem' }}
        >
          <button
            type="button"
            class="pastel__dropdown__trigger pastel__btn pastel__btn--sm"
            aria-haspopup="listbox"
            aria-expanded={menuOpen() ? 'true' : 'false'}
            aria-label={`Current theme: ${label()}`}
            onClick={toggleMenu}
          >
            {/* Colour swatch for the active theme/mode */}
            <span
              style={{
                display: 'inline-block',
                width: '0.75rem',
                height: '0.75rem',
                'border-radius': '50%',
                background: SWATCH[current().theme][current().mode],
                border: '1px solid var(--pastel-border)',
                'margin-right': '0.35rem',
                'flex-shrink': '0',
              }}
              aria-hidden="true"
            />
            <span class="pastel__dropdown__label">{label()}</span>
          </button>

          <ul
            role="listbox"
            aria-label="Choose theme and mode"
            class="pastel__dropdown__menu"
            hidden={!menuOpen() || undefined}
            tabIndex={-1}
            onKeyDown={onMenuKeyDown}
            style={{ 'min-width': '11rem' }}
          >
            {/* Light themes group */}
            <li class="pastel__dropdown__group-label" role="presentation">Light</li>
            {THEMES.map((t) => {
              const isSelected = current().theme === t && current().mode === 'light'
              return (
                <li
                  role="option"
                  aria-selected={isSelected ? 'true' : 'false'}
                  class="pastel__dropdown__option"
                  data-value={`${t}-light`}
                  onClick={() => apply(t, 'light')}
                  onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); apply(t, 'light') } }}
                  tabIndex={-1}
                >
                  <span
                    class="pastel__dropdown__option-swatch"
                    style={{ background: SWATCH[t].light }}
                    aria-hidden="true"
                  />
                  {t[0]!.toUpperCase()}{t.slice(1)}
                  <span class="pastel__dropdown__option-check" aria-hidden="true">✓</span>
                </li>
              )
            })}

            <li class="pastel__dropdown__divider" role="separator" />

            {/* Dark themes group */}
            <li class="pastel__dropdown__group-label" role="presentation">Dark</li>
            {THEMES.map((t) => {
              const isSelected = current().theme === t && current().mode === 'dark'
              return (
                <li
                  role="option"
                  aria-selected={isSelected ? 'true' : 'false'}
                  class="pastel__dropdown__option"
                  data-value={`${t}-dark`}
                  onClick={() => apply(t, 'dark')}
                  onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); apply(t, 'dark') } }}
                  tabIndex={-1}
                >
                  <span
                    class="pastel__dropdown__option-swatch"
                    style={{
                      background: SWATCH[t].dark,
                      border: '1px solid var(--pastel-border)',
                    }}
                    aria-hidden="true"
                  />
                  {t[0]!.toUpperCase()}{t.slice(1)} Dark
                  <span class="pastel__dropdown__option-check" aria-hidden="true">✓</span>
                </li>
              )
            })}
          </ul>
        </div>

      </div>
    </nav>
  )
}
