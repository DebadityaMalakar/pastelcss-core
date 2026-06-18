import { createResource, Suspense } from 'solid-js'
import { useLocation } from '@solidjs/router'
import MarkdownPage from '../components/MarkdownPage'

// Vite registers every file that matches — import is lazy by default.
const mdFiles = import.meta.glob('../../content/*.md', {
  query: '?raw',
  import: 'default',
}) as Record<string, () => Promise<string>>

function slugFromPath(pathname: string): string {
  // '/getting-started' → 'getting-started'
  // '/components/button' → 'button'
  return pathname.split('/').pop() ?? ''
}

export default function DocPage() {
  const location = useLocation()
  const filePath = () => `../../content/${slugFromPath(location.pathname)}.md`

  const [content] = createResource(filePath, async (path) => {
    const loader = mdFiles[path]
    if (!loader) return '# Not found\n\nNo documentation exists for this page yet.'
    return loader()
  })

  return (
    <Suspense fallback={<LoadingFallback />}>
      <MarkdownPage content={content() ?? ''} />
    </Suspense>
  )
}

function LoadingFallback() {
  return (
    <div style={{ display: 'flex', 'align-items': 'center', 'justify-content': 'center', padding: '4rem' }}>
      <span
        class="pastel__btn pastel__btn--primary pastel__btn--loading pastel__btn--icon"
        aria-busy="true"
        aria-label="Loading…"
      />
    </div>
  )
}
