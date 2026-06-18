import DemoBlock from '../components/DemoBlock'
import DemoSection from '../components/DemoSection'

export default function SectionDemo() {
  return (
    <div class="docs-demos">
      <DemoSection title="Default">
        <DemoBlock col raised>
          <section class="pastel__section" style={{ width: '100%' }}>
            <div class="pastel__section__inner">
              <h2 class="pastel__section__title">Section heading</h2>
              <p class="pastel__section__lead">A lead paragraph describing the purpose of this content section.</p>
            </div>
          </section>
        </DemoBlock>
      </DemoSection>

      <DemoSection title="With subtitle overline">
        <DemoBlock col raised>
          <section class="pastel__section" style={{ width: '100%' }}>
            <div class="pastel__section__inner">
              <p class="pastel__section__subtitle">Features</p>
              <h2 class="pastel__section__title">Everything you need</h2>
              <p class="pastel__section__lead">Tokens, themes, components, and utilities — all in one package.</p>
            </div>
          </section>
        </DemoBlock>
      </DemoSection>

      <DemoSection title="Background variants">
        <DemoBlock col raised>
          <section class="pastel__section pastel__section--tinted" style={{ width: '100%' }}>
            <div class="pastel__section__inner">
              <p class="pastel__section__subtitle">Tinted</p>
              <h2 class="pastel__section__title">Primary-tinted background</h2>
            </div>
          </section>
          <section class="pastel__section pastel__section--raised" style={{ width: '100%' }}>
            <div class="pastel__section__inner">
              <p class="pastel__section__subtitle">Raised</p>
              <h2 class="pastel__section__title">Soft shadow lift</h2>
            </div>
          </section>
          <section class="pastel__section pastel__section--inverse" style={{ width: '100%' }}>
            <div class="pastel__section__inner">
              <p class="pastel__section__subtitle">Inverse</p>
              <h2 class="pastel__section__title">Inverse token background</h2>
            </div>
          </section>
        </DemoBlock>
      </DemoSection>

      <DemoSection title="Size modifiers">
        <DemoBlock col raised>
          <section class="pastel__section pastel__section--sm pastel__section--tinted" style={{ width: '100%' }}>
            <div class="pastel__section__inner">
              <p class="pastel__section__subtitle">SM</p>
              <h2 class="pastel__section__title">Compact padding</h2>
            </div>
          </section>
          <section class="pastel__section pastel__section--lg pastel__section--tinted" style={{ width: '100%' }}>
            <div class="pastel__section__inner">
              <p class="pastel__section__subtitle">LG</p>
              <h2 class="pastel__section__title">Generous padding</h2>
            </div>
          </section>
        </DemoBlock>
      </DemoSection>
    </div>
  )
}
