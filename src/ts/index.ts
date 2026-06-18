// ─── PastelCSS · Master JS Entry ─────────────────────────────────────────────
// Auto-init (side-effect import):
//   import 'pastelcss'
//
// Selective:
//   import { accordion, dropdown } from 'pastelcss'
//   accordion.init()

export { accordion } from './components/accordion';
export { alert }     from './components/alert';
export { button }    from './components/button';
export { dropdown }  from './components/dropdown';
export { sidebar, openSidebar, closeSidebar } from './components/sidebar';
export { navbar }    from './components/navbar';

export type {
  PastelTheme,
  PastelMode,
  PastelComponent,
  PastelAccordionOptions,
  PastelAlertOptions,
  PastelDropdownChangeEvent,
} from './types';

// ─── Auto-init ────────────────────────────────────────────────────────────────
import { accordion } from './components/accordion';
import { alert }     from './components/alert';
import { button }    from './components/button';
import { dropdown }  from './components/dropdown';
import { sidebar }   from './components/sidebar';
import { navbar }    from './components/navbar';

function initAll(): void {
  accordion.init();
  alert.init();
  button.init();
  dropdown.init();
  sidebar.init();
  navbar.init();
}

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAll, { once: true });
  } else {
    initAll();
  }
}
