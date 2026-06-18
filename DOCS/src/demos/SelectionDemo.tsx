import { createSignal } from 'solid-js'
import DemoBlock from '../components/DemoBlock'
import DemoSection from '../components/DemoSection'

function Picker(props: {
  options: string[]
  initial?: number
  size?: 'sm' | 'lg'
  pill?: boolean
  full?: boolean
  ariaLabel: string
}) {
  const [active, setActive] = createSignal(props.initial ?? 0)

  const cls = [
    'pastel__selection',
    props.size && `pastel__selection--${props.size}`,
    props.pill && 'pastel__selection--pill',
    props.full && 'pastel__selection--full',
  ].filter(Boolean).join(' ')

  return (
    <div class={cls} role="group" aria-label={props.ariaLabel}>
      {props.options.map((opt, i) => (
        <button
          class="pastel__selection__item"
          aria-pressed={active() === i ? 'true' : 'false'}
          onClick={() => setActive(i)}
        >
          {opt}
        </button>
      ))}
    </div>
  )
}

export default function SelectionDemo() {
  return (
    <div class="docs-demos">
      <DemoSection title="Default">
        <DemoBlock center raised>
          <Picker options={['Grid', 'List', 'Table']} ariaLabel="View mode" />
        </DemoBlock>
      </DemoSection>

      <DemoSection title="Sizes">
        <DemoBlock col center raised>
          <Picker options={['Day', 'Week', 'Month']} size="sm" ariaLabel="Period (small)" />
          <Picker options={['Day', 'Week', 'Month']} ariaLabel="Period (default)" initial={1} />
          <Picker options={['Day', 'Week', 'Month']} size="lg" ariaLabel="Period (large)" initial={2} />
        </DemoBlock>
      </DemoSection>

      <DemoSection title="Pill shape">
        <DemoBlock center raised>
          <Picker options={['Light', 'Dark', 'System']} pill ariaLabel="Theme" />
        </DemoBlock>
      </DemoSection>

      <DemoSection title="Full width">
        <DemoBlock col raised>
          <Picker options={['Left', 'Center', 'Right', 'Justify']} full ariaLabel="Text alignment" />
        </DemoBlock>
      </DemoSection>

      <DemoSection title="Icon-only">
        <DemoBlock center raised>
          <div
            class="pastel__selection"
            role="group"
            aria-label="Layout view"
            onClick={(e) => {
              const item = (e.target as Element).closest('.pastel__selection__item')
              if (!item) return
              e.currentTarget.querySelectorAll('.pastel__selection__item')
                .forEach(b => b.setAttribute('aria-pressed', 'false'))
              item.setAttribute('aria-pressed', 'true')
            }}
          >
            <button class="pastel__selection__item" aria-pressed="true" aria-label="Grid view">⊞</button>
            <button class="pastel__selection__item" aria-pressed="false" aria-label="List view">☰</button>
            <button class="pastel__selection__item" aria-pressed="false" aria-label="Table view">⊟</button>
          </div>
        </DemoBlock>
      </DemoSection>
    </div>
  )
}
