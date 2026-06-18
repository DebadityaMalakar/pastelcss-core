import DemoBlock from '../components/DemoBlock'
import DemoSection from '../components/DemoSection'

export default function CardDemo() {
  return (
    <div class="docs-demos">
      <DemoSection title="Basic card">
        <DemoBlock raised>
          <div class="pastel__card" style={{ width: '18rem' }}>
            <div class="pastel__card__body">
              <h3 class="pastel__card__title">Card title</h3>
              <p class="pastel__card__text">Supporting description text for this card component.</p>
            </div>
          </div>
        </DemoBlock>
      </DemoSection>

      <DemoSection title="Full card with header badge and footer">
        <DemoBlock raised>
          <div class="pastel__card" style={{ width: '18rem' }}>
            <div class="pastel__card__header">
              <span class="pastel__card__badge">New</span>
            </div>
            <div class="pastel__card__body">
              <h3 class="pastel__card__title">Full card example</h3>
              <p class="pastel__card__text">Header badge, body copy, and footer actions all in one card.</p>
            </div>
            <div class="pastel__card__footer">
              <button class="pastel__btn pastel__btn--primary pastel__btn--sm">Action</button>
              <button class="pastel__btn pastel__btn--ghost pastel__btn--sm">Cancel</button>
            </div>
          </div>
        </DemoBlock>
      </DemoSection>

      <DemoSection title="Variants">
        <DemoBlock raised>
          {[
            { mod: 'raised',      label: 'Raised',      desc: 'Stronger shadow elevation.' },
            { mod: 'flat',        label: 'Flat',        desc: 'No border or shadow.' },
            { mod: 'tinted',      label: 'Tinted',      desc: 'Primary-tinted background.' },
            { mod: 'interactive', label: 'Interactive', desc: 'Hover to see lift.' },
          ].map(v => (
            <div class={`pastel__card pastel__card--${v.mod}`} style={{ width: '13rem' }}>
              <div class="pastel__card__body">
                <h3 class="pastel__card__title">{v.label}</h3>
                <p class="pastel__card__text">{v.desc}</p>
              </div>
            </div>
          ))}
        </DemoBlock>
      </DemoSection>

      <DemoSection title="Card grid">
        <DemoBlock col raised>
          <div class="pastel__card-grid" style={{ width: '100%' }}>
            {['Design tokens', 'Seven themes', 'Dark mode', 'WCAG AA', '294 Gradients', 'TypeScript'].map(title => (
              <div class="pastel__card">
                <div class="pastel__card__body">
                  <h3 class="pastel__card__title">{title}</h3>
                  <p class="pastel__card__text">A short description for this feature card goes here.</p>
                </div>
              </div>
            ))}
          </div>
        </DemoBlock>
      </DemoSection>

      <DemoSection title="Horizontal layout">
        <DemoBlock col raised>
          <div class="pastel__card pastel__card--horizontal" style={{ 'max-width': '32rem', width: '100%' }}>
            <div style={{
              width: '6rem', 'min-height': '6rem', 'flex-shrink': '0',
              background: 'var(--pastel-surface-raised)',
              display: 'flex', 'align-items': 'center', 'justify-content': 'center',
              'font-size': '2rem',
            }}>🎨</div>
            <div class="pastel__card__body">
              <h3 class="pastel__card__title">Horizontal card</h3>
              <p class="pastel__card__text">Media on the left, content on the right.</p>
            </div>
          </div>
        </DemoBlock>
      </DemoSection>
    </div>
  )
}
