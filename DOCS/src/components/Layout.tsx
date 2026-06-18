import { Suspense, type ParentProps } from 'solid-js'
import Sidebar from './Sidebar'
import DocsNavbar from './DocsNavbar'

export default function Layout(props: ParentProps) {
  return (
    <div class="docs-shell">
      <DocsNavbar />

      <div class="docs-body">
        <Sidebar />
        <main id="main-content" class="docs-main" tabIndex={-1}>
          <Suspense>{props.children}</Suspense>
        </main>
      </div>

      <footer class="docs-footer" aria-label="Site footer">
        <span>
          © 2026{' '}
          <strong style={{ color: 'var(--pastel-text)' }}>Debaditya Malakar</strong>
          {' / '}
          <strong style={{ color: 'var(--pastel-text)' }}>Lunar Cogs Studio</strong>
        </span>
        <nav class="docs-footer__links" aria-label="Footer links">
          <a href="/getting-started">Docs</a>
          <a href="/themes">Themes</a>
          <a href="/components/button">Components</a>
          <a
            href="https://github.com/DebadityaMalakar/pastelcss-core"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub ↗
          </a>
          <a
            href="https://github.com/DebadityaMalakar/pastelcss-core/blob/main/LICENSE"
            target="_blank"
            rel="noopener noreferrer"
          >
            MIT Licence
          </a>
        </nav>
      </footer>
    </div>
  )
}
