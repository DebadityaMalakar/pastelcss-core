import DemoBlock from '../components/DemoBlock'
import DemoSection from '../components/DemoSection'

const Chip = (props: { label: string; bg?: string }) => (
  <div style={{
    background: props.bg ?? 'color-mix(in srgb, var(--pastel-primary) 25%, var(--pastel-surface))',
    border: '1.5px solid var(--pastel-primary)',
    'border-radius': '4px',
    color: 'var(--pastel-primary-dark)',
    'font-size': '0.75rem',
    'font-weight': '700',
    padding: '0.25rem 0.625rem',
    'white-space': 'nowrap',
  }}>
    {props.label}
  </div>
)

export default function SpacingDemo() {
  return (
    <div class="docs-demos">
      <DemoSection title="Flex row with gap">
        <DemoBlock raised>
          <div class="flex items-center gap-4" style={{ width: '100%' }}>
            <Chip label="gap-4" />
            <Chip label="gap-4" />
            <Chip label="gap-4" />
            <Chip label="gap-4" />
          </div>
        </DemoBlock>
        <DemoBlock col raised>
          <div class="flex flex-col gap-3" style={{ width: '100%' }}>
            <Chip label="flex-col gap-3" />
            <Chip label="flex-col gap-3" />
            <Chip label="flex-col gap-3" />
          </div>
        </DemoBlock>
      </DemoSection>

      <DemoSection title="justify-content">
        <DemoBlock col raised>
          {(['justify-start', 'justify-center', 'justify-end', 'justify-between'] as const).map(cls => (
            <div
              class={`flex ${cls}`}
              style={{
                width: '100%', gap: '0.5rem',
                border: '1px dashed var(--pastel-border)',
                'border-radius': '4px', padding: '0.5rem',
              }}
            >
              <Chip label="A" />
              <Chip label="B" bg="color-mix(in srgb, var(--pastel-secondary) 25%, var(--pastel-surface))" />
              <Chip label="C" bg="color-mix(in srgb, var(--pastel-tertiary) 25%, var(--pastel-surface))" />
              <code style={{ 'font-size': '0.7rem', color: 'var(--pastel-muted)', 'margin-left': 'auto', 'align-self': 'center', 'flex-shrink': '0' }}>.{cls}</code>
            </div>
          ))}
        </DemoBlock>
      </DemoSection>

      <DemoSection title="Padding scale">
        <DemoBlock raised>
          {([1, 2, 3, 4, 6, 8] as const).map(n => (
            <div
              class={`p-${n}`}
              style={{
                background: 'color-mix(in srgb, var(--pastel-primary) 15%, var(--pastel-surface))',
                border: '1.5px solid var(--pastel-primary)',
                'border-radius': '4px',
                display: 'inline-flex', 'align-items': 'center', 'justify-content': 'center',
              }}
            >
              <span style={{ 'font-size': '0.7rem', 'font-weight': '700', color: 'var(--pastel-primary-dark)' }}>p-{n}</span>
            </div>
          ))}
        </DemoBlock>
      </DemoSection>

      <DemoSection title="mx-auto centering">
        <DemoBlock col raised>
          <div
            class="mx-auto"
            style={{
              background: 'var(--pastel-surface-raised)',
              border: '1.5px solid var(--pastel-border)',
              'border-radius': '8px', padding: '1rem',
              'max-width': '20rem', width: '100%',
              'text-align': 'center', 'font-size': '0.875rem', color: 'var(--pastel-muted)',
            }}
          >
            .mx-auto · max-width: 20rem
          </div>
        </DemoBlock>
      </DemoSection>

      <DemoSection title="Border radius">
        <DemoBlock raised>
          {(['none', 'xs', 'sm', 'md', 'lg', 'xl', 'full'] as const).map(r => (
            <div
              class={`rounded-${r}`}
              style={{
                width: '3.25rem', height: '3.25rem',
                background: 'color-mix(in srgb, var(--pastel-primary) 25%, var(--pastel-surface))',
                border: '1.5px solid var(--pastel-primary)',
                display: 'flex', 'align-items': 'center', 'justify-content': 'center',
                'font-size': '0.55rem', 'font-weight': '700', color: 'var(--pastel-primary-dark)',
                'text-align': 'center',
              }}
            >
              {r}
            </div>
          ))}
        </DemoBlock>
      </DemoSection>

      <DemoSection title="Shadow scale">
        <DemoBlock raised>
          {(['none', 'xs', 'sm', 'md', 'lg'] as const).map(s => (
            <div
              class={`rounded-md shadow-${s}`}
              style={{
                width: '6rem', height: '4rem',
                background: 'var(--pastel-surface)',
                border: '1px solid var(--pastel-border)',
                display: 'flex', 'align-items': 'center', 'justify-content': 'center',
                'font-size': '0.7rem', 'font-weight': '600', color: 'var(--pastel-muted)',
              }}
            >
              shadow-{s}
            </div>
          ))}
        </DemoBlock>
      </DemoSection>
    </div>
  )
}
