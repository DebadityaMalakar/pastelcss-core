import { createSignal } from 'solid-js'
import DemoBlock from '../components/DemoBlock'
import DemoSection from '../components/DemoSection'

export default function DropdownDemo() {
  const [open1, setOpen1] = createSignal(false)
  const [open2, setOpen2] = createSignal(false)

  return (
    <div class="docs-demos">
      <DemoSection title="Basic dropdown">
        <DemoBlock center raised>
          <div style={{ position: 'relative', display: 'inline-block', 'min-height': '12rem', 'align-items': 'flex-start', display: 'flex' }}>
            <div class={`pastel__dropdown${open1() ? ' pastel__dropdown--open' : ''}`}>
              <button
                class="pastel__dropdown__trigger pastel__btn pastel__btn--ghost"
                aria-haspopup="listbox"
                aria-expanded={open1() ? 'true' : 'false'}
                onClick={() => setOpen1(o => !o)}
              >
                Options ▾
              </button>
              <ul
                class="pastel__dropdown__menu"
                role="listbox"
                hidden={!open1() || undefined}
                style={{ 'min-width': '12rem' }}
              >
                <li class="pastel__dropdown__option" role="option" aria-selected="false" tabIndex={-1} onClick={() => setOpen1(false)}>Edit</li>
                <li class="pastel__dropdown__option" role="option" aria-selected="false" tabIndex={-1} onClick={() => setOpen1(false)}>Duplicate</li>
                <li class="pastel__dropdown__divider" role="separator" />
                <li class="pastel__dropdown__option" role="option" aria-selected="false" tabIndex={-1} onClick={() => setOpen1(false)}>Archive</li>
                <li class="pastel__dropdown__option pastel__dropdown__option--danger" role="option" aria-selected="false" tabIndex={-1} onClick={() => setOpen1(false)}>Delete</li>
              </ul>
            </div>
          </div>
        </DemoBlock>
      </DemoSection>

      <DemoSection title="With groups and labels">
        <DemoBlock center raised>
          <div style={{ 'min-height': '16rem', display: 'flex', 'align-items': 'flex-start' }}>
            <div class={`pastel__dropdown${open2() ? ' pastel__dropdown--open' : ''}`}>
              <button
                class="pastel__dropdown__trigger pastel__btn pastel__btn--primary pastel__btn--sm"
                aria-haspopup="listbox"
                aria-expanded={open2() ? 'true' : 'false'}
                onClick={() => setOpen2(o => !o)}
              >
                Actions ▾
              </button>
              <ul
                class="pastel__dropdown__menu"
                role="listbox"
                hidden={!open2() || undefined}
                style={{ 'min-width': '14rem' }}
              >
                <li class="pastel__dropdown__group-label" role="presentation">View</li>
                <li class="pastel__dropdown__option" role="option" aria-selected="false" tabIndex={-1} onClick={() => setOpen2(false)}>Open</li>
                <li class="pastel__dropdown__option" role="option" aria-selected="false" tabIndex={-1} onClick={() => setOpen2(false)}>Preview</li>
                <li class="pastel__dropdown__divider" role="separator" />
                <li class="pastel__dropdown__group-label" role="presentation">Manage</li>
                <li class="pastel__dropdown__option" role="option" aria-selected="false" tabIndex={-1} onClick={() => setOpen2(false)}>Rename</li>
                <li class="pastel__dropdown__option" role="option" aria-selected="false" tabIndex={-1} onClick={() => setOpen2(false)}>Move to folder</li>
                <li class="pastel__dropdown__divider" role="separator" />
                <li class="pastel__dropdown__option pastel__dropdown__option--danger" role="option" aria-selected="false" tabIndex={-1} onClick={() => setOpen2(false)}>Delete permanently</li>
              </ul>
            </div>
          </div>
        </DemoBlock>
      </DemoSection>
    </div>
  )
}
