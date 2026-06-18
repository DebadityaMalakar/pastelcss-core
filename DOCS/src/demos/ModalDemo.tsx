import { createSignal } from 'solid-js'
import DemoBlock from '../components/DemoBlock'
import DemoSection from '../components/DemoSection'

export default function ModalDemo() {
  const [open, setOpen] = createSignal(false)
  const [openLg, setOpenLg] = createSignal(false)

  return (
    <div class="docs-demos">
      <DemoSection title="Default modal">
        <DemoBlock center raised>
          <button class="pastel__btn pastel__btn--primary" onClick={() => setOpen(true)}>
            Open modal
          </button>
        </DemoBlock>

        <div
          class="pastel__modal-overlay"
          aria-hidden={open() ? 'false' : 'true'}
          onClick={(e) => { if (e.target === e.currentTarget) setOpen(false) }}
        >
          <div
            class="pastel__modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="demo-modal-title"
            tabIndex={-1}
          >
            <div class="pastel__modal__header">
              <h2 class="pastel__modal__title" id="demo-modal-title">Confirm deletion</h2>
              <button
                class="pastel__modal__close pastel__btn pastel__btn--ghost pastel__btn--icon"
                aria-label="Close dialog"
                onClick={() => setOpen(false)}
              >
                <span aria-hidden="true">✕</span>
              </button>
            </div>
            <div class="pastel__modal__body">
              <p>Are you sure you want to delete this item? This action cannot be undone.</p>
            </div>
            <div class="pastel__modal__footer">
              <button class="pastel__btn pastel__btn--ghost" onClick={() => setOpen(false)}>Cancel</button>
              <button class="pastel__btn pastel__btn--failure" onClick={() => setOpen(false)}>Delete</button>
            </div>
          </div>
        </div>
      </DemoSection>

      <DemoSection title="Large modal">
        <DemoBlock center raised>
          <button class="pastel__btn pastel__btn--secondary" onClick={() => setOpenLg(true)}>
            Open large modal
          </button>
        </DemoBlock>

        <div
          class="pastel__modal-overlay"
          aria-hidden={openLg() ? 'false' : 'true'}
          onClick={(e) => { if (e.target === e.currentTarget) setOpenLg(false) }}
        >
          <div
            class="pastel__modal pastel__modal--lg"
            role="dialog"
            aria-modal="true"
            aria-labelledby="demo-modal-lg-title"
            tabIndex={-1}
          >
            <div class="pastel__modal__header">
              <h2 class="pastel__modal__title" id="demo-modal-lg-title">Large modal (56rem)</h2>
              <button
                class="pastel__modal__close pastel__btn pastel__btn--ghost pastel__btn--icon"
                aria-label="Close"
                onClick={() => setOpenLg(false)}
              >✕</button>
            </div>
            <div class="pastel__modal__body">
              <p>This is a large modal. Use it for forms, detail views, or rich content that needs more horizontal space.</p>
              <br />
              <p>Click the backdrop or the close button to dismiss. In a real app, pressing <kbd>Escape</kbd> should also close it.</p>
            </div>
            <div class="pastel__modal__footer">
              <button class="pastel__btn pastel__btn--ghost" onClick={() => setOpenLg(false)}>Close</button>
              <button class="pastel__btn pastel__btn--primary" onClick={() => setOpenLg(false)}>Confirm</button>
            </div>
          </div>
        </div>
      </DemoSection>
    </div>
  )
}
