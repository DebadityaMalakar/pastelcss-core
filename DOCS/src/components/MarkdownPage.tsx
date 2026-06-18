import { createMemo, type JSX } from 'solid-js'
import { marked } from 'marked'

interface Props {
  content: string
}

export default function MarkdownPage(props: Props): JSX.Element {
  // Parse once per content change
  const html = createMemo(() => marked.parse(props.content) as string)

  return (
    <article
      class="pastel-docs-content"
      // Sanitisation note: all MD content is static, author-controlled source files.
      // eslint-disable-next-line solid/no-innerhtml
      innerHTML={html()}
      style={{
        'max-width': '52rem',
        margin: '0 auto',
        padding: '2.5rem 2rem',
      }}
    />
  )
}
