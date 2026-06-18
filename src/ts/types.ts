// ─── PastelCSS · Shared Types ─────────────────────────────────────────────────

export type PastelTheme =
  | 'violet'
  | 'indigo'
  | 'blue'
  | 'green'
  | 'yellow'
  | 'orange'
  | 'red';

export type PastelMode = 'light' | 'dark';

export interface PastelDropdownChangeEvent extends CustomEvent {
  detail: { value: string; label: string };
}

export interface PastelComponent {
  /** Attach event listeners and mutate DOM to enhance the element. */
  init(root?: Element | Document): void;
  /** Remove all event listeners added by this component. */
  destroy(root?: Element | Document): void;
}

export interface PastelAccordionOptions {
  /** Allow multiple panels open simultaneously. Default: false. */
  multiple?: boolean;
  /** Animate panel height on open/close. Default: true. */
  animate?: boolean;
}

export interface PastelAlertOptions {
  /** Duration (ms) before auto-dismiss. 0 = never. Default: 0. */
  autoDismiss?: number;
  /** Callback fired after the alert is removed from the DOM. */
  onDismiss?: (el: HTMLElement) => void;
}
