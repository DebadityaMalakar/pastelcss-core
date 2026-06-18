import { type ParentProps } from 'solid-js'

interface Props extends ParentProps {
  title: string
}

export default function DemoSection(props: Props) {
  return (
    <div class="docs-demo-section">
      <p class="docs-demo-section__title">{props.title}</p>
      {props.children}
    </div>
  )
}
