import { type ParentProps, Show } from 'solid-js'

interface Props extends ParentProps {
  label?: string
  col?: boolean
  center?: boolean
  raised?: boolean
  dark?: boolean
}

export default function DemoBlock(props: Props) {
  const previewClass = () => {
    const base = 'docs-demo-block__preview'
    const mods = [
      props.col    && `${base}--col`,
      props.center && `${base}--center`,
      props.raised && `${base}--raised`,
      props.dark   && `${base}--dark`,
    ].filter(Boolean).join(' ')
    return mods ? `${base} ${mods}` : base
  }

  return (
    <div class="docs-demo-block">
      <div class={previewClass()}>{props.children}</div>
      <Show when={props.label}>
        <div class="docs-demo-block__label">{props.label}</div>
      </Show>
    </div>
  )
}
