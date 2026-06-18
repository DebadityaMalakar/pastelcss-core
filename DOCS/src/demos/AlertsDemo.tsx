import { createSignal } from 'solid-js'
import DemoBlock from '../components/DemoBlock'
import DemoSection from '../components/DemoSection'

export default function AlertsDemo() {
  const [showDismissible, setShowDismissible] = createSignal(true)

  return (
    <div class="docs-demos">
      <DemoSection title="Variants">
        <DemoBlock col>
          <div class="pastel__alert pastel__alert--info" role="status" aria-live="polite">
            <span class="pastel__alert__icon" aria-hidden="true">ℹ</span>
            <div class="pastel__alert__body">
              <strong class="pastel__alert__title">Information</strong>
              <p class="pastel__alert__text">Your changes have been saved to the draft.</p>
            </div>
          </div>
          <div class="pastel__alert pastel__alert--success" role="status" aria-live="polite">
            <span class="pastel__alert__icon" aria-hidden="true">✓</span>
            <div class="pastel__alert__body">
              <strong class="pastel__alert__title">Success</strong>
              <p class="pastel__alert__text">Profile updated successfully.</p>
            </div>
          </div>
          <div class="pastel__alert pastel__alert--warning" role="status" aria-live="polite">
            <span class="pastel__alert__icon" aria-hidden="true">⚠</span>
            <div class="pastel__alert__body">
              <strong class="pastel__alert__title">Warning</strong>
              <p class="pastel__alert__text">You are using 90% of your storage quota.</p>
            </div>
          </div>
          <div class="pastel__alert pastel__alert--failure" role="alert" aria-live="assertive">
            <span class="pastel__alert__icon" aria-hidden="true">✕</span>
            <div class="pastel__alert__body">
              <strong class="pastel__alert__title">Error</strong>
              <p class="pastel__alert__text">Could not connect to the server. Please try again.</p>
            </div>
          </div>
        </DemoBlock>
      </DemoSection>

      <DemoSection title="Dismissible">
        <DemoBlock col>
          {showDismissible() ? (
            <div class="pastel__alert pastel__alert--warning" role="status" aria-live="polite">
              <span class="pastel__alert__icon" aria-hidden="true">⚠</span>
              <div class="pastel__alert__body">
                <strong class="pastel__alert__title">Low storage</strong>
                <p class="pastel__alert__text">Clean up old files to free space.</p>
              </div>
              <button
                class="pastel__alert__dismiss pastel__btn pastel__btn--ghost pastel__btn--icon"
                aria-label="Dismiss alert"
                onClick={() => setShowDismissible(false)}
              >
                <span aria-hidden="true">✕</span>
              </button>
            </div>
          ) : (
            <button class="pastel__btn pastel__btn--ghost pastel__btn--sm" onClick={() => setShowDismissible(true)}>
              Restore alert
            </button>
          )}
        </DemoBlock>
      </DemoSection>

      <DemoSection title="Banner">
        <DemoBlock col raised>
          <div class="pastel__alert pastel__alert--failure pastel__alert--banner" role="alert">
            Site maintenance scheduled for 02:00 UTC on Sunday.
          </div>
          <div class="pastel__alert pastel__alert--info pastel__alert--banner" role="status">
            New version v0.2.0 is available — check the changelog.
          </div>
        </DemoBlock>
      </DemoSection>

      <DemoSection title="Outline style">
        <DemoBlock col raised>
          <div class="pastel__alert pastel__alert--info pastel__alert--outline" role="status" aria-live="polite">Outline info alert</div>
          <div class="pastel__alert pastel__alert--success pastel__alert--outline" role="status" aria-live="polite">Outline success alert</div>
          <div class="pastel__alert pastel__alert--warning pastel__alert--outline" role="status" aria-live="polite">Outline warning alert</div>
        </DemoBlock>
      </DemoSection>
    </div>
  )
}
