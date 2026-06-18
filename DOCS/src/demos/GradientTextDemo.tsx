import DemoBlock from '../components/DemoBlock'
import DemoSection from '../components/DemoSection'

const PAIRS = [
  { cls: 'pastel__gradient-text--violet-blue--300',    label: 'Violet → Blue' },
  { cls: 'pastel__gradient-text--indigo-violet--300',  label: 'Indigo → Violet' },
  { cls: 'pastel__gradient-text--blue-green--300',     label: 'Blue → Green' },
  { cls: 'pastel__gradient-text--green-yellow--300',   label: 'Green → Yellow' },
  { cls: 'pastel__gradient-text--yellow-orange--300',  label: 'Yellow → Orange' },
  { cls: 'pastel__gradient-text--orange-red--300',     label: 'Orange → Red' },
  { cls: 'pastel__gradient-text--red-violet--300',     label: 'Red → Violet' },
  { cls: 'pastel__gradient-text--violet-orange--400',  label: 'Violet → Orange (400)' },
  { cls: 'pastel__gradient-text--blue-red--500',       label: 'Blue → Red (500)' },
  { cls: 'pastel__gradient-text--green-blue--500 pastel__gradient-text--to-br',   label: 'Green → Blue ↘' },
  { cls: 'pastel__gradient-text--indigo-orange--300 pastel__gradient-text--to-tr', label: 'Indigo → Orange ↗' },
  { cls: 'pastel__gradient-text--violet-green--300 pastel__gradient-text--radial', label: 'Violet → Green (radial)' },
]

const SHADES = [100, 200, 300, 400, 500, 600, 700] as const
const DIRECTIONS = ['to-r', 'to-br', 'to-b', 'to-tr', 'radial'] as const

export default function GradientTextDemo() {
  return (
    <div class="docs-demos">
      <DemoSection title="VIBGYOR pairs at shade 300">
        <DemoBlock col center raised>
          {PAIRS.map(p => (
            <span
              class={`pastel__gradient-text ${p.cls}`}
              style={{ 'font-size': '1.75rem', 'font-weight': '800', 'letter-spacing': '-0.02em' }}
            >
              {p.label}
            </span>
          ))}
        </DemoBlock>
      </DemoSection>

      <DemoSection title="Shade scale — violet → orange">
        <DemoBlock col raised>
          {SHADES.map(shade => (
            <span
              class={`pastel__gradient-text pastel__gradient-text--violet-orange--${shade}`}
              style={{ 'font-size': '1.5rem', 'font-weight': '700' }}
            >
              Shade {shade}
            </span>
          ))}
        </DemoBlock>
      </DemoSection>

      <DemoSection title="Direction modifiers — blue → green (400)">
        <DemoBlock raised>
          {DIRECTIONS.map(dir => (
            <span
              class={`pastel__gradient-text pastel__gradient-text--blue-green--400 pastel__gradient-text--${dir}`}
              style={{ 'font-size': '1.25rem', 'font-weight': '700' }}
            >
              {dir}
            </span>
          ))}
        </DemoBlock>
      </DemoSection>

      <DemoSection title="In context">
        <DemoBlock col center raised>
          <h2 style={{ 'font-size': '2.5rem', 'font-weight': '800', 'letter-spacing': '-0.03em', margin: 0 }}>
            <span class="pastel__gradient-text pastel__gradient-text--violet-blue--300">
              Build beautiful UIs
            </span>
          </h2>
          <p style={{ 'font-size': '1.125rem', color: 'var(--pastel-muted)', margin: 0, 'text-align': 'center' }}>
            Designed for{' '}
            <span class="pastel__gradient-text pastel__gradient-text--indigo-violet--400 font-semi">
              modern interfaces
            </span>
          </p>
          <span
            class="pastel__gradient-text pastel__gradient-text--yellow-orange--500 font-bold uppercase tracking-wide text-sm"
          >
            New release
          </span>
        </DemoBlock>
      </DemoSection>
    </div>
  )
}
