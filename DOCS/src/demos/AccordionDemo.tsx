import DemoBlock from '../components/DemoBlock'
import DemoSection from '../components/DemoSection'

export default function AccordionDemo() {
  return (
    <div class="docs-demos">
      <DemoSection title="CSS-only (native details)">
        <DemoBlock col raised>
          <details class="pastel__accordion" style={{ width: '100%' }}>
            <summary class="pastel__accordion__trigger">What is PastelCSS?</summary>
            <div class="pastel__accordion__panel">
              PastelCSS is a pastel-palette CSS framework with an optional TypeScript API. It ships seven VIBGYOR themes, light and dark mode, and WCAG AA contrast on every variant.
            </div>
          </details>
          <details class="pastel__accordion" style={{ width: '100%' }}>
            <summary class="pastel__accordion__trigger">How do I install it?</summary>
            <div class="pastel__accordion__panel">
              Run <code>bun add github:DebadityaMalakar/pastelcss-core</code> to install from GitHub. npm publishing is planned for v1.0.0 stable.
            </div>
          </details>
          <details class="pastel__accordion" style={{ width: '100%' }}>
            <summary class="pastel__accordion__trigger">Does it work without JavaScript?</summary>
            <div class="pastel__accordion__panel">
              Yes. The CSS-only path uses native <code>&lt;details&gt;</code> / <code>&lt;summary&gt;</code> elements. Add the JS layer only where you need animated height transitions or full ARIA keyboard patterns.
            </div>
          </details>
        </DemoBlock>
      </DemoSection>

      <DemoSection title="Joined modifier">
        <DemoBlock col raised>
          <div class="pastel__accordion pastel__accordion--joined" style={{ width: '100%' }}>
            <details class="pastel__accordion__item">
              <summary class="pastel__accordion__trigger">Section one</summary>
              <div class="pastel__accordion__panel">Content for section one.</div>
            </details>
            <details class="pastel__accordion__item">
              <summary class="pastel__accordion__trigger">Section two</summary>
              <div class="pastel__accordion__panel">Content for section two.</div>
            </details>
            <details class="pastel__accordion__item">
              <summary class="pastel__accordion__trigger">Section three</summary>
              <div class="pastel__accordion__panel">Content for section three.</div>
            </details>
          </div>
        </DemoBlock>
      </DemoSection>

      <DemoSection title="Flush modifier">
        <DemoBlock col raised>
          <div class="pastel__accordion pastel__accordion--flush" style={{ width: '100%' }}>
            <details class="pastel__accordion">
              <summary class="pastel__accordion__trigger">No border, no shadow</summary>
              <div class="pastel__accordion__panel">The flush variant removes the outer border and shadow — useful inside card bodies or panels that already have a container.</div>
            </details>
          </div>
        </DemoBlock>
      </DemoSection>
    </div>
  )
}
