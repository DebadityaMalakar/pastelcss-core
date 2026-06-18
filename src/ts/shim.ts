// ─── PastelCSS · IIFE Shim ────────────────────────────────────────────────────
// Compiled to dist/pastel.shim.js — drop into any page with a <script> tag.
// Exposes window.PastelCSS on load and auto-inits all components.
//
//   <script src="dist/pastel.shim.js"></script>
//   <script>PastelCSS.setTheme('blue', 'dark')</script>

import { accordion } from './components/accordion';
import { alert }     from './components/alert';
import { button }    from './components/button';
import { dropdown }  from './components/dropdown';
import { sidebar, openSidebar, closeSidebar } from './components/sidebar';
import { navbar }    from './components/navbar';
import type { PastelTheme, PastelMode } from './types';

const PastelCSS = {
  accordion,
  alert,
  button,
  dropdown,
  sidebar,
  navbar,

  /** Initialise all components under root (default: document). */
  init(root: Element | Document = document): void {
    accordion.init(root);
    alert.init(root);
    button.init(root);
    dropdown.init(root);
    sidebar.init(root);
    navbar.init(root);
  },

  /** Destroy all component listeners under root. */
  destroy(root: Element | Document = document): void {
    accordion.destroy(root);
    alert.destroy(root);
    button.destroy(root);
    dropdown.destroy(root);
    sidebar.destroy(root);
    navbar.destroy(root);
  },

  /** Apply a VIBGYOR theme and optional mode to a target element (default: <html>). */
  setTheme(theme: PastelTheme, mode?: PastelMode, target: HTMLElement = document.documentElement): void {
    target.dataset['pastelTheme'] = theme;
    if (mode === 'dark') {
      target.dataset['pastelMode'] = 'dark';
    } else {
      delete target.dataset['pastelMode'];
    }
  },

  openSidebar,
  closeSidebar,
};

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => PastelCSS.init(), { once: true });
  } else {
    PastelCSS.init();
  }
}

export default PastelCSS;
