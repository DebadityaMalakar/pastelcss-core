import { createSignal } from 'solid-js'
import DemoBlock from '../components/DemoBlock'
import DemoSection from '../components/DemoSection'

export default function ButtonDemo() {
  const [loading, setLoading] = createSignal(false)

  function triggerLoad() {
    setLoading(true)
    setTimeout(() => setLoading(false), 2000)
  }

  return (
    <div class="docs-demos">
      <DemoSection title="Variants">
        <DemoBlock>
          <button class="pastel__btn pastel__btn--primary">Primary</button>
          <button class="pastel__btn pastel__btn--secondary">Secondary</button>
          <button class="pastel__btn pastel__btn--success">Success</button>
          <button class="pastel__btn pastel__btn--warning">Warning</button>
          <button class="pastel__btn pastel__btn--failure">Failure</button>
          <button class="pastel__btn pastel__btn--ghost">Ghost</button>
          <button class="pastel__btn pastel__btn--link">Link</button>
        </DemoBlock>
      </DemoSection>

      <DemoSection title="Sizes">
        <DemoBlock>
          <button class="pastel__btn pastel__btn--primary pastel__btn--xs">XS</button>
          <button class="pastel__btn pastel__btn--primary pastel__btn--sm">SM</button>
          <button class="pastel__btn pastel__btn--primary">MD</button>
          <button class="pastel__btn pastel__btn--primary pastel__btn--lg">LG</button>
          <button class="pastel__btn pastel__btn--primary pastel__btn--xl">XL</button>
        </DemoBlock>
      </DemoSection>

      <DemoSection title="Shape">
        <DemoBlock>
          <button class="pastel__btn pastel__btn--primary pastel__btn--pill">Pill</button>
          <button class="pastel__btn pastel__btn--secondary pastel__btn--square">Square</button>
          <button class="pastel__btn pastel__btn--ghost pastel__btn--icon" aria-label="Close">✕</button>
          <button class="pastel__btn pastel__btn--primary pastel__btn--full" style={{ 'max-width': '16rem' }}>Full width</button>
        </DemoBlock>
      </DemoSection>

      <DemoSection title="States">
        <DemoBlock>
          <button class="pastel__btn pastel__btn--primary" disabled aria-disabled="true">Disabled</button>
          <button
            class={`pastel__btn pastel__btn--primary${loading() ? ' pastel__btn--loading' : ''}`}
            aria-busy={loading() ? 'true' : 'false'}
            onClick={triggerLoad}
          >
            {loading() ? 'Saving…' : 'Click to load'}
          </button>
          <button
            class="pastel__btn pastel__btn--ghost"
            aria-pressed="false"
            onClick={(e) => {
              const btn = e.currentTarget
              const pressed = btn.getAttribute('aria-pressed') === 'true'
              btn.setAttribute('aria-pressed', String(!pressed))
              btn.textContent = pressed ? 'Toggle' : 'Toggled ✓'
            }}
          >
            Toggle
          </button>
        </DemoBlock>
      </DemoSection>

      <DemoSection title="Button group">
        <DemoBlock>
          <div class="pastel__btn-group" role="group" aria-label="Text alignment">
            {['Left', 'Centre', 'Right'].map((label, i) => (
              <button
                class="pastel__btn pastel__btn--ghost"
                aria-pressed={i === 0 ? 'true' : 'false'}
                onClick={(e) => {
                  const group = e.currentTarget.closest('.pastel__btn-group')!
                  group.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', 'false'))
                  e.currentTarget.setAttribute('aria-pressed', 'true')
                }}
              >
                {label}
              </button>
            ))}
          </div>
        </DemoBlock>
      </DemoSection>
    </div>
  )
}
