// ─── PastelCSS · Alert JS Enhancement ────────────────────────────────────────
// Progressive enhancement for dismissible alerts.
// Static (non-dismissible) alerts work without this file.
//
// What this adds:
//   - Dismiss animation on [data-pastel-dismiss] button click
//   - Auto-dismiss after a configurable timeout
//   - Focus management after dismissal (moves to next focusable sibling)
//
// Usage:
//   import { alert } from 'pastelcss/js'
//   alert.init()
//   alert.dismiss(element, { onDismiss: (el) => console.log('gone', el) })

import type { PastelAlertOptions, PastelComponent } from '../types';

const ALERT_SELECTOR   = '.pastel__alert';
const DISMISS_SELECTOR = '[data-pastel-dismiss]';
const DISMISS_CLASS    = 'pastel__alert--dismissing';
const ANIM_MS          = 220;

function nextFocusable(el: HTMLElement): HTMLElement | null {
  const focusable = 'a[href],button:not([disabled]),input,select,textarea,[tabindex]:not([tabindex="-1"])';
  let node: Element | null = el.nextElementSibling;
  while (node) {
    if (node.matches(focusable)) return node as HTMLElement;
    const found = node.querySelector<HTMLElement>(focusable);
    if (found) return found;
    node = node.nextElementSibling;
  }
  return (el.closest<HTMLElement>(focusable + ':not(.pastel__alert)') ?? null);
}

export function dismiss(el: HTMLElement, opts: PastelAlertOptions = {}): void {
  if (el.classList.contains(DISMISS_CLASS)) return;

  el.classList.add(DISMISS_CLASS);

  const next = nextFocusable(el);

  setTimeout(() => {
    next?.focus({ preventScroll: true });
    el.remove();
    opts.onDismiss?.(el);
  }, ANIM_MS);
}

function wireAlert(el: HTMLElement, opts: PastelAlertOptions): () => void {
  let timer: ReturnType<typeof setTimeout> | undefined;

  function onDismissClick(e: MouseEvent): void {
    const btn = (e.target as HTMLElement).closest<HTMLElement>(DISMISS_SELECTOR);
    if (btn && el.contains(btn)) {
      clearTimeout(timer);
      dismiss(el, opts);
    }
  }

  el.addEventListener('click', onDismissClick);

  if (opts.autoDismiss && opts.autoDismiss > 0) {
    timer = setTimeout(() => dismiss(el, opts), opts.autoDismiss);
  }

  return () => {
    clearTimeout(timer);
    el.removeEventListener('click', onDismissClick);
  };
}

const cleanups = new WeakMap<HTMLElement, () => void>();

export const alert: PastelComponent = {
  init(root: Element | Document = document): void {
    root.querySelectorAll<HTMLElement>(`${ALERT_SELECTOR}:has(${DISMISS_SELECTOR})`).forEach((el) => {
      if (cleanups.has(el)) return;

      const opts: PastelAlertOptions = {
        autoDismiss: Number(el.dataset['pastelAutodismiss'] ?? 0),
      };
      cleanups.set(el, wireAlert(el, opts));
    });
  },

  destroy(root: Element | Document = document): void {
    root.querySelectorAll<HTMLElement>(ALERT_SELECTOR).forEach((el) => {
      cleanups.get(el)?.();
      cleanups.delete(el);
    });
  },
};
