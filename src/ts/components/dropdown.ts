// ─── PastelCSS · Dropdown ─────────────────────────────────────────────────────
// Progressive enhancement for [data-pastel-dropdown] elements.
//
// Features:
//   - Open/close with animation class
//   - Full keyboard nav: Arrow Up/Down, Home, End, Enter/Space, Escape
//   - Type-ahead search (first match by character)
//   - Updates trigger label to reflect selected option
//   - Fires pastel:dropdown:change CustomEvent on selection
//   - Closes on outside click or Escape
//
// Usage:
//   import { dropdown } from 'pastelcss'
//   dropdown.init()
//
//   // Listen for changes
//   el.addEventListener('pastel:dropdown:change', (e) => {
//     console.log(e.detail) // { value: string, label: string }
//   })

import type { PastelComponent } from '../types'

const SELECTOR     = '[data-pastel-dropdown]'
const TRIGGER_SEL  = '.pastel__dropdown__trigger'
const MENU_SEL     = '.pastel__dropdown__menu'
const OPTION_SEL   = '.pastel__dropdown__option:not([aria-disabled="true"])'
const OPEN_CLASS   = 'pastel__dropdown--open'
const FOCUSED_ATTR = 'data-pastel-focused'

function getOptions(menu: HTMLElement): HTMLElement[] {
  return Array.from(menu.querySelectorAll<HTMLElement>(OPTION_SEL))
}

function focusOption(options: HTMLElement[], idx: number): void {
  options.forEach((o) => o.removeAttribute(FOCUSED_ATTR))
  options[idx]?.setAttribute(FOCUSED_ATTR, '')
  options[idx]?.scrollIntoView({ block: 'nearest' })
}

function currentFocusIdx(options: HTMLElement[]): number {
  return options.findIndex((o) => o.hasAttribute(FOCUSED_ATTR))
}

function selectOption(
  wrapper: HTMLElement,
  trigger: HTMLElement,
  menu: HTMLElement,
  option: HTMLElement,
): void {
  const value = option.dataset['value'] ?? ''
  const labelEl = option.cloneNode(true) as HTMLElement
  // Strip internal elements (swatch, check) for the trigger label
  labelEl.querySelectorAll('.pastel__dropdown__option-swatch, .pastel__dropdown__option-check').forEach((el) => el.remove())
  const label = labelEl.textContent?.trim() ?? ''

  // Update aria-selected
  getOptions(menu).forEach((o) => o.setAttribute('aria-selected', 'false'))
  option.setAttribute('aria-selected', 'true')

  // Update trigger text (preserve the ::after chevron — it's CSS-only)
  const triggerLabel = trigger.querySelector('.pastel__dropdown__label')
  if (triggerLabel) {
    triggerLabel.textContent = label
  }

  wrapper.dispatchEvent(new CustomEvent('pastel:dropdown:change', {
    bubbles: true,
    detail: { value, label },
  }))
}

function openMenu(wrapper: HTMLElement, trigger: HTMLElement, menu: HTMLElement): void {
  menu.removeAttribute('hidden')
  wrapper.classList.add(OPEN_CLASS)
  trigger.setAttribute('aria-expanded', 'true')

  // Focus the currently selected option, or the first
  const options = getOptions(menu)
  const selectedIdx = options.findIndex((o) => o.getAttribute('aria-selected') === 'true')
  focusOption(options, selectedIdx >= 0 ? selectedIdx : 0)

  menu.setAttribute('tabindex', '-1')
  menu.focus({ preventScroll: true })

  wrapper.dispatchEvent(new CustomEvent('pastel:dropdown:open', { bubbles: true }))
}

function closeMenu(wrapper: HTMLElement, trigger: HTMLElement, menu: HTMLElement): void {
  wrapper.classList.remove(OPEN_CLASS)
  trigger.setAttribute('aria-expanded', 'false')
  getOptions(menu).forEach((o) => o.removeAttribute(FOCUSED_ATTR))
  menu.setAttribute('hidden', '')
  wrapper.dispatchEvent(new CustomEvent('pastel:dropdown:close', { bubbles: true }))
}

function isOpen(wrapper: HTMLElement): boolean {
  return wrapper.classList.contains(OPEN_CLASS)
}

function wireDropdown(wrapper: HTMLElement): () => void {
  const trigger = wrapper.querySelector<HTMLElement>(TRIGGER_SEL)
  const menu    = wrapper.querySelector<HTMLElement>(MENU_SEL)
  if (!trigger || !menu) return () => {}

  // Ensure IDs are linked
  if (!menu.id) menu.id = `pastel-dd-${Math.random().toString(36).slice(2, 7)}`
  trigger.setAttribute('aria-controls', menu.id)
  trigger.setAttribute('aria-haspopup', 'listbox')
  if (!trigger.getAttribute('aria-expanded')) trigger.setAttribute('aria-expanded', 'false')

  let typeaheadTimer: ReturnType<typeof setTimeout> | undefined
  let typeaheadStr = ''

  function onTriggerClick(): void {
    isOpen(wrapper) ? closeMenu(wrapper, trigger!, menu!) : openMenu(wrapper, trigger!, menu!)
  }

  function onMenuKeyDown(e: KeyboardEvent): void {
    const options = getOptions(menu!)
    const idx = currentFocusIdx(options)

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault()
        focusOption(options, Math.min(idx + 1, options.length - 1))
        break
      case 'ArrowUp':
        e.preventDefault()
        focusOption(options, Math.max(idx - 1, 0))
        break
      case 'Home':
        e.preventDefault()
        focusOption(options, 0)
        break
      case 'End':
        e.preventDefault()
        focusOption(options, options.length - 1)
        break
      case 'Enter':
      case ' ':
        e.preventDefault()
        if (idx >= 0 && options[idx]) {
          selectOption(wrapper, trigger!, menu!, options[idx]!)
          closeMenu(wrapper, trigger!, menu!)
          trigger!.focus()
        }
        break
      case 'Escape':
        e.preventDefault()
        closeMenu(wrapper, trigger!, menu!)
        trigger!.focus()
        break
      case 'Tab':
        closeMenu(wrapper, trigger!, menu!)
        break
      default:
        // Type-ahead: jump to first option starting with the typed character
        if (e.key.length === 1) {
          clearTimeout(typeaheadTimer)
          typeaheadStr += e.key.toLowerCase()
          const match = options.findIndex((o) =>
            (o.textContent ?? '').trim().toLowerCase().startsWith(typeaheadStr)
          )
          if (match >= 0) focusOption(options, match)
          typeaheadTimer = setTimeout(() => { typeaheadStr = '' }, 500)
        }
    }
  }

  function onMenuClick(e: MouseEvent): void {
    const option = (e.target as HTMLElement).closest<HTMLElement>(OPTION_SEL)
    if (!option || !menu!.contains(option)) return
    selectOption(wrapper, trigger!, menu!, option)
    closeMenu(wrapper, trigger!, menu!)
    trigger!.focus()
  }

  function onDocClick(e: MouseEvent): void {
    if (isOpen(wrapper) && !wrapper.contains(e.target as Node)) {
      closeMenu(wrapper, trigger!, menu!)
    }
  }

  trigger.addEventListener('click', onTriggerClick)
  menu.addEventListener('keydown', onMenuKeyDown)
  menu.addEventListener('click', onMenuClick)
  document.addEventListener('click', onDocClick)

  return () => {
    trigger!.removeEventListener('click', onTriggerClick)
    menu!.removeEventListener('keydown', onMenuKeyDown)
    menu!.removeEventListener('click', onMenuClick)
    document.removeEventListener('click', onDocClick)
  }
}

const cleanups = new WeakMap<HTMLElement, () => void>()

export const dropdown: PastelComponent = {
  init(root: Element | Document = document): void {
    root.querySelectorAll<HTMLElement>(SELECTOR).forEach((el) => {
      if (cleanups.has(el)) return
      cleanups.set(el, wireDropdown(el))
    })
  },

  destroy(root: Element | Document = document): void {
    root.querySelectorAll<HTMLElement>(SELECTOR).forEach((el) => {
      cleanups.get(el)?.()
      cleanups.delete(el)
    })
  },
}
