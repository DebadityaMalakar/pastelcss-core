import { createResource, createMemo, Suspense, Show } from 'solid-js'
import { Dynamic } from 'solid-js/web'
import { useLocation } from '@solidjs/router'
import MarkdownPage from '../components/MarkdownPage'
import { demoRegistry } from '../demos'

const mdFiles = import.meta.glob('../../content/*.md', {
  query: '?raw',
  import: 'default',
}) as Record<string, () => Promise<string>>

function slugFromPath(pathname: string): string {
  return pathname.split('/').pop() ?? ''
}

export default function DocPage() {
  const location = useLocation()
  const slug = createMemo(() => slugFromPath(location.pathname))
  const filePath = createMemo(() => `../../content/${slug()}.md`)
  const DemoComp = createMemo(() => demoRegistry[slug()])

  const [content] = createResource(filePath, async (path) => {
    const loader = mdFiles[path]
    if (!loader) return ''
    return loader()
  })

  return (
    <Suspense fallback={<LoadingFallback />}>
      <Show when={DemoComp()}>
        <Dynamic component={DemoComp()} />
      </Show>
      <Show when={content()}>
        <MarkdownPage content={content()!} />
      </Show>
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
