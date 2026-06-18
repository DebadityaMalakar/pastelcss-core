// ─── PastelCSS · Navbar JS Enhancement ───────────────────────────────────────
// Progressive enhancement for the mobile burger-menu in .pastel__navbar.
//
// Features:
//   - Toggles .pastel__navbar__menu--open on the menu element
//   - Syncs aria-expanded on the burger button
//   - Closes the menu on Escape or outside click
//   - Marks the current page link with aria-current="page" if not already set
//
// Usage:
//   import { navbar } from 'pastelcss'
//   navbar.init()

import type { PastelComponent } from '../types';

const SELECTOR   = '.pastel__navbar';
const BURGER     = '.pastel__navbar__burger';
const MENU       = '.pastel__navbar__menu';
const OPEN_CLASS = 'pastel__navbar__menu--open';

function wireNavbar(nav: HTMLElement): () => void {
  const burger = nav.querySelector<HTMLElement>(BURGER);
  const menuId = burger?.getAttribute('aria-controls');
  const menu   = menuId
    ? (document.getElementById(menuId) as HTMLElement | null)
    : nav.querySelector<HTMLElement>(MENU);

  // Mark current page link
  nav.querySelectorAll<HTMLAnchorElement>('.pastel__navbar__link').forEach((link) => {
    if (!link.getAttribute('aria-current') && link.href === location.href) {
      link.setAttribute('aria-current', 'page');
      link.classList.add('pastel__navbar__link--active');
    }
  });

  if (!burger || !menu) return () => {};

  function isOpen(): boolean {
    return menu!.classList.contains(OPEN_CLASS);
  }

  function openMenu(): void {
    menu!.classList.add(OPEN_CLASS);
    burger!.setAttribute('aria-expanded', 'true');
    menu!.removeAttribute('aria-hidden');
  }

  function closeMenu(): void {
    menu!.classList.remove(OPEN_CLASS);
    burger!.setAttribute('aria-expanded', 'false');
    menu!.setAttribute('aria-hidden', 'true');
  }

  function onBurgerClick(): void {
    isOpen() ? closeMenu() : openMenu();
  }

  function onKeyDown(e: KeyboardEvent): void {
    if (e.key === 'Escape' && isOpen()) {
      closeMenu();
      burger!.focus();
    }
  }

  function onDocClick(e: MouseEvent): void {
    if (isOpen() && !nav.contains(e.target as Node)) {
      closeMenu();
    }
  }

  burger.addEventListener('click', onBurgerClick);
  document.addEventListener('keydown', onKeyDown);
  document.addEventListener('click', onDocClick);

  // Set initial state
  menu.setAttribute('aria-hidden', 'true');
  burger.setAttribute('aria-expanded', 'false');

  return () => {
    burger.removeEventListener('click', onBurgerClick);
    document.removeEventListener('keydown', onKeyDown);
    document.removeEventListener('click', onDocClick);
  };
}

const cleanups = new WeakMap<HTMLElement, () => void>();

export const navbar: PastelComponent = {
  init(root: Element | Document = document): void {
    root.querySelectorAll<HTMLElement>(SELECTOR).forEach((el) => {
      if (cleanups.has(el)) return;
      cleanups.set(el, wireNavbar(el));
    });
  },

  destroy(root: Element | Document = document): void {
    root.querySelectorAll<HTMLElement>(SELECTOR).forEach((el) => {
      cleanups.get(el)?.();
      cleanups.delete(el);
    });
  },
};
