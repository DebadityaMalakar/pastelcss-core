// ─── PastelCSS · Accordion JS Enhancement ────────────────────────────────────
// Progressive enhancement for [data-pastel-accordion] elements.
// CSS-only <details>/<summary> accordions work without this file.
//
// What this adds over CSS-only:
//   - Smooth height animation
//   - Correct ARIA (aria-expanded, aria-controls, role="region")
//   - Keyboard: Enter/Space open trigger; Escape closes; Arrow keys navigate
//   - Single-panel mode (closing others when one opens)
//
// Usage (auto-init via index.ts):
//   import { accordion } from 'pastelcss/js'
//   accordion.init()            // wires all [data-pastel-accordion] on page
//   accordion.init(myContainer) // wires only within a container
//   accordion.destroy()         // removes all listeners

import type { PastelAccordionOptions, PastelComponent } from '../types';

const SELECTOR = '[data-pastel-accordion]';
const TRIGGER  = '.pastel__accordion__trigger';
const PANEL    = '.pastel__accordion__panel';
const ANIM_MS  = 200;

function getItems(root: Element): HTMLElement[] {
  return Array.from(root.querySelectorAll<HTMLElement>(TRIGGER));
}

function openPanel(trigger: HTMLElement, panel: HTMLElement, animate: boolean): void {
  trigger.setAttribute('aria-expanded', 'true');
  panel.removeAttribute('hidden');

  if (!animate) return;

  panel.style.height = '0';
  panel.classList.add('pastel__accordion__panel--animating');
  requestAnimationFrame(() => {
    panel.style.height = panel.scrollHeight + 'px';
    panel.addEventListener(
      'transitionend',
      () => { panel.style.height = ''; panel.classList.remove('pastel__accordion__panel--animating'); },
      { once: true },
    );
  });
}

function closePanel(trigger: HTMLElement, panel: HTMLElement, animate: boolean): void {
  trigger.setAttribute('aria-expanded', 'false');

  if (!animate) {
    panel.setAttribute('hidden', '');
    return;
  }

  panel.style.height = panel.scrollHeight + 'px';
  panel.classList.add('pastel__accordion__panel--animating');
  requestAnimationFrame(() => {
    panel.style.height = '0';
    panel.addEventListener(
      'transitionend',
      () => {
        panel.style.height = '';
        panel.classList.remove('pastel__accordion__panel--animating');
        panel.setAttribute('hidden', '');
      },
      { once: true },
    );
  });
}

function wireAccordion(root: Element, opts: Required<PastelAccordionOptions>): () => void {
  const triggers = getItems(root);

  function toggle(trigger: HTMLElement): void {
    const panelId = trigger.getAttribute('aria-controls');
    if (!panelId) return;
    const panel = document.getElementById(panelId) as HTMLElement | null;
    if (!panel) return;

    const isOpen = trigger.getAttribute('aria-expanded') === 'true';

    if (!opts.multiple) {
      // Close all siblings
      triggers.forEach((t) => {
        if (t === trigger) return;
        const pId = t.getAttribute('aria-controls');
        const p = pId ? (document.getElementById(pId) as HTMLElement | null) : null;
        if (p && t.getAttribute('aria-expanded') === 'true') {
          closePanel(t, p, opts.animate);
        }
      });
    }

    if (isOpen) {
      closePanel(trigger, panel, opts.animate);
    } else {
      openPanel(trigger, panel, opts.animate);
    }
  }

  function onKeyDown(e: KeyboardEvent): void {
    const target = e.target as HTMLElement;
    if (!target.matches(TRIGGER)) return;

    const idx = triggers.indexOf(target);

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      triggers[(idx + 1) % triggers.length]?.focus();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      triggers[(idx - 1 + triggers.length) % triggers.length]?.focus();
    } else if (e.key === 'Home') {
      e.preventDefault();
      triggers[0]?.focus();
    } else if (e.key === 'End') {
      e.preventDefault();
      triggers[triggers.length - 1]?.focus();
    } else if (e.key === 'Escape') {
      const panelId = target.getAttribute('aria-controls');
      const panel = panelId ? (document.getElementById(panelId) as HTMLElement | null) : null;
      if (panel && target.getAttribute('aria-expanded') === 'true') {
        closePanel(target, panel, opts.animate);
        target.focus();
      }
    }
  }

  function onClick(e: MouseEvent): void {
    const target = (e.target as HTMLElement).closest<HTMLElement>(TRIGGER);
    if (target && root.contains(target)) toggle(target);
  }

  // Ensure ARIA attributes are present
  triggers.forEach((trigger) => {
    if (!trigger.getAttribute('aria-expanded')) {
      trigger.setAttribute('aria-expanded', 'false');
    }
    const panelId = trigger.getAttribute('aria-controls');
    if (panelId) {
      const panel = document.getElementById(panelId);
      if (panel) {
        if (!panel.getAttribute('role')) panel.setAttribute('role', 'region');
        const triggerId = trigger.id || (trigger.id = `pastel-acc-trigger-${Math.random().toString(36).slice(2, 7)}`);
        if (!panel.getAttribute('aria-labelledby')) panel.setAttribute('aria-labelledby', triggerId);
        if (trigger.getAttribute('aria-expanded') !== 'true') panel.setAttribute('hidden', '');
      }
    }
    // Make sure trigger is a button (accessibility)
    if (trigger.tagName !== 'BUTTON' && trigger.tagName !== 'SUMMARY') {
      trigger.setAttribute('role', 'button');
      trigger.setAttribute('tabindex', '0');
    }
  });

  root.addEventListener('click', onClick);
  root.addEventListener('keydown', onKeyDown);

  return () => {
    root.removeEventListener('click', onClick);
    root.removeEventListener('keydown', onKeyDown);
  };
}

// Registry for cleanup
const cleanups = new WeakMap<Element, () => void>();

export const accordion: PastelComponent = {
  init(root: Element | Document = document): void {
    const scope = root instanceof Document ? document.documentElement : root;
    scope.querySelectorAll<HTMLElement>(SELECTOR).forEach((el) => {
      if (cleanups.has(el)) return; // already wired

      const opts: Required<PastelAccordionOptions> = {
        multiple: el.dataset['pastelMultiple'] === 'true',
        animate: el.dataset['pastelAnimate'] !== 'false',
      };
      cleanups.set(el, wireAccordion(el, opts));
    });
  },

  destroy(root: Element | Document = document): void {
    const scope = root instanceof Document ? document.documentElement : root;
    scope.querySelectorAll<HTMLElement>(SELECTOR).forEach((el) => {
      cleanups.get(el)?.();
      cleanups.delete(el);
    });
  },
};
