// ─── PastelCSS · Button JS Enhancement ───────────────────────────────────────
// Progressive enhancement for toggle buttons and theme switching.
// All visual states (loading, disabled) are CSS-driven — this file only
// manages ARIA state that CSS cannot handle.
//
// Features:
//   - Toggle buttons: syncs aria-pressed on click
//   - Theme switcher: [data-pastel-theme-toggle="<name>"] sets data attribute
//
// Usage:
//   import { button } from 'pastelcss/js'
//   button.init()

import type { PastelTheme, PastelComponent } from '../types';

const TOGGLE_SELECTOR       = '.pastel__btn[aria-pressed]';
const THEME_TOGGLE_SELECTOR = '[data-pastel-theme-toggle]';

function onToggleClick(e: MouseEvent): void {
  const btn = (e.target as HTMLElement).closest<HTMLElement>(TOGGLE_SELECTOR);
  if (!btn) return;
  const pressed = btn.getAttribute('aria-pressed') === 'true';
  btn.setAttribute('aria-pressed', String(!pressed));
}

function onThemeClick(e: MouseEvent): void {
  const btn = (e.target as HTMLElement).closest<HTMLElement>(THEME_TOGGLE_SELECTOR);
  if (!btn) return;
  const theme = btn.dataset['pastelThemeToggle'] as PastelTheme | undefined;
  if (!theme) return;

  const target = btn.dataset['pastelThemeTarget']
    ? document.querySelector(btn.dataset['pastelThemeTarget'])
    : document.documentElement;

  if (target instanceof HTMLElement) {
    target.dataset['pastelTheme'] = theme;
  }

  // Update aria-pressed on all theme toggles
  document.querySelectorAll<HTMLElement>(THEME_TOGGLE_SELECTOR).forEach((el) => {
    el.setAttribute('aria-pressed', String(el.dataset['pastelThemeToggle'] === theme));
  });
}

let _cleanup: (() => void) | null = null;

export const button: PastelComponent = {
  init(_root: Element | Document = document): void {
    if (_cleanup) return;
    document.addEventListener('click', onToggleClick);
    document.addEventListener('click', onThemeClick);
    _cleanup = () => {
      document.removeEventListener('click', onToggleClick);
      document.removeEventListener('click', onThemeClick);
    };
  },

  destroy(_root: Element | Document = document): void {
    _cleanup?.();
    _cleanup = null;
  },
};
