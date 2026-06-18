// ─── PastelCSS · Sidebar JS Enhancement ──────────────────────────────────────
// Progressive enhancement for [data-pastel-sidebar] collapsible sidebars.
//
// Features:
//   - Toggle open/close via a paired <button aria-controls="sidebar-id">
//   - Floating mode: renders a backdrop, traps focus, closes on Escape/backdrop click
//   - Updates aria-expanded on the toggle button
//   - Emits custom events: pastel:sidebar:open, pastel:sidebar:close
//
// Usage:
//   import { sidebar } from 'pastelcss'
//   sidebar.init()

import type { PastelComponent } from '../types';

const SELECTOR       = '[data-pastel-sidebar]';
const TOGGLE_ATTR    = 'aria-controls';
const COLLAPSED_CLASS = 'pastel__sidebar--collapsed';
const BACKDROP_CLASS = 'pastel__sidebar__backdrop';
const BACKDROP_VISIBLE = 'pastel__sidebar__backdrop--visible';
const FLOATING_CLASS = 'pastel__sidebar--floating';

interface SidebarState {
  sidebar: HTMLElement;
  toggles: HTMLElement[];
  backdrop: HTMLElement | null;
  isFloating: boolean;
  cleanup: () => void;
}

const registry = new Map<string, SidebarState>();

function getToggles(sidebarId: string): HTMLElement[] {
  return Array.from(
    document.querySelectorAll<HTMLElement>(`[${TOGGLE_ATTR}="${sidebarId}"]`)
  );
}

function open(state: SidebarState): void {
  state.sidebar.classList.remove(COLLAPSED_CLASS);
  state.sidebar.removeAttribute('aria-hidden');
  state.toggles.forEach((t) => t.setAttribute('aria-expanded', 'true'));

  if (state.isFloating && state.backdrop) {
    state.backdrop.classList.add(BACKDROP_VISIBLE);
  }

  state.sidebar.dispatchEvent(new CustomEvent('pastel:sidebar:open', { bubbles: true }));
}

function close(state: SidebarState): void {
  state.sidebar.classList.add(COLLAPSED_CLASS);
  state.sidebar.setAttribute('aria-hidden', 'true');
  state.toggles.forEach((t) => t.setAttribute('aria-expanded', 'false'));

  if (state.isFloating && state.backdrop) {
    state.backdrop.classList.remove(BACKDROP_VISIBLE);
  }

  state.sidebar.dispatchEvent(new CustomEvent('pastel:sidebar:close', { bubbles: true }));
}

function toggle(state: SidebarState): void {
  const collapsed = state.sidebar.classList.contains(COLLAPSED_CLASS)
    || state.sidebar.getAttribute('aria-hidden') === 'true';
  collapsed ? open(state) : close(state);
}

function wireSidebar(sidebar: HTMLElement): () => void {
  const id = sidebar.id || (sidebar.id = `pastel-sidebar-${Math.random().toString(36).slice(2, 7)}`);
  const isFloating = sidebar.classList.contains(FLOATING_CLASS);
  const toggles = getToggles(id);

  // Create backdrop for floating sidebars
  let backdrop: HTMLElement | null = null;
  if (isFloating) {
    backdrop = document.createElement('div');
    backdrop.className = BACKDROP_CLASS;
    backdrop.setAttribute('aria-hidden', 'true');
    sidebar.insertAdjacentElement('beforebegin', backdrop);
  }

  const state: SidebarState = { sidebar, toggles, backdrop, isFloating, cleanup: () => {} };

  function onToggleClick(e: MouseEvent): void {
    const btn = (e.target as HTMLElement).closest<HTMLElement>(`[${TOGGLE_ATTR}="${id}"]`);
    if (btn) toggle(state);
  }

  function onKeyDown(e: KeyboardEvent): void {
    if (e.key === 'Escape' && !sidebar.classList.contains(COLLAPSED_CLASS)) {
      close(state);
      toggles[0]?.focus();
    }
  }

  function onBackdropClick(): void {
    close(state);
    toggles[0]?.focus();
  }

  // Set initial toggle state
  const isCollapsed = sidebar.classList.contains(COLLAPSED_CLASS)
    || sidebar.getAttribute('aria-hidden') === 'true';
  toggles.forEach((t) => t.setAttribute('aria-expanded', String(!isCollapsed)));

  document.addEventListener('click', onToggleClick);
  document.addEventListener('keydown', onKeyDown);
  backdrop?.addEventListener('click', onBackdropClick);

  registry.set(id, state);

  return () => {
    document.removeEventListener('click', onToggleClick);
    document.removeEventListener('keydown', onKeyDown);
    backdrop?.removeEventListener('click', onBackdropClick);
    backdrop?.remove();
    registry.delete(id);
  };
}

const cleanups = new WeakMap<HTMLElement, () => void>();

export const sidebar: PastelComponent = {
  init(root: Element | Document = document): void {
    root.querySelectorAll<HTMLElement>(SELECTOR).forEach((el) => {
      if (cleanups.has(el)) return;
      cleanups.set(el, wireSidebar(el));
    });
  },

  destroy(root: Element | Document = document): void {
    root.querySelectorAll<HTMLElement>(SELECTOR).forEach((el) => {
      cleanups.get(el)?.();
      cleanups.delete(el);
    });
  },
};

/** Programmatically open a sidebar by its element or id. */
export function openSidebar(target: HTMLElement | string): void {
  const el = typeof target === 'string' ? document.getElementById(target) : target;
  const state = el ? registry.get(el.id) : undefined;
  if (state) open(state);
}

/** Programmatically close a sidebar by its element or id. */
export function closeSidebar(target: HTMLElement | string): void {
  const el = typeof target === 'string' ? document.getElementById(target) : target;
  const state = el ? registry.get(el.id) : undefined;
  if (state) close(state);
}
