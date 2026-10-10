/**
 * Deep drawer module: one interface owns drawer state, focus trap,
 * Escape, link-click close, desktop close and lifecycle. The Header
 * fallback script is gone; this module is the single source of truth.
 */
export interface DrawerOptions {
  panelId?: string;
  openTriggerId?: string;
  closeButtonId?: string;
  /** Mirrors the `max-width: 1023px` media query in global.css. */
  desktopBreakpoint?: number;
}

export interface Drawer {
  open(): void;
  close(restoreFocus?: boolean): void;
  toggle(): void;
  isOpen(): boolean;
  destroy(): void;
}

const DEFAULTS: Required<DrawerOptions> = {
  panelId: 'menu-content',
  openTriggerId: 'menu-open',
  closeButtonId: 'menu-close',
  desktopBreakpoint: 1024,
};

function focusableIn(panel: HTMLElement): HTMLElement[] {
  return [
    ...panel.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'),
  ];
}

export function createDrawer(options: DrawerOptions = {}): Drawer {
  const { panelId, openTriggerId, closeButtonId, desktopBreakpoint } = {
    ...DEFAULTS,
    ...options,
  };
  let returnFocusTo: HTMLElement | null = null;

  const panel = (): HTMLElement | null => document.getElementById(panelId);
  const trigger = (): HTMLElement | null =>
    document.getElementById(openTriggerId);

  function open(): void {
    const el = panel();
    const btn = trigger();
    if (!el || !btn) return;
    el.classList.add('is-open');
    el.setAttribute('aria-hidden', 'false');
    el.toggleAttribute('inert', false);
    btn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    returnFocusTo = btn;
    el.querySelector<HTMLElement>(`#${closeButtonId}`)?.focus();
  }

  function close(restoreFocus = true): void {
    const el = panel();
    const btn = trigger();
    if (!el || !btn) return;
    el.classList.remove('is-open');
    el.setAttribute('aria-hidden', 'true');
    el.toggleAttribute('inert', true);
    btn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    if (restoreFocus) {
      (returnFocusTo || btn).focus();
      returnFocusTo = null;
    }
  }

  function toggle(): void {
    if (isOpen()) close();
    else open();
  }

  function isOpen(): boolean {
    return panel()?.classList.contains('is-open') ?? false;
  }

  function onClick(event: MouseEvent): void {
    const target = event.target as HTMLElement | null;
    if (!target) return;
    if (target.closest(`#${openTriggerId}`)) {
      event.preventDefault();
      open();
    } else if (target.closest(`#${closeButtonId}`)) {
      event.preventDefault();
      close();
    } else if (target.closest(`#${panelId} a`)) {
      close();
    }
  }

  function onKeydown(event: KeyboardEvent): void {
    const el = panel();
    if (!el?.classList.contains('is-open')) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      close();
      return;
    }
    if (event.key !== 'Tab') return;
    const focusable = focusableIn(el);
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last?.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first?.focus();
    }
  }

  function closeOnDesktop(): void {
    if (window.innerWidth >= desktopBreakpoint && isOpen()) close(false);
  }

  document.addEventListener('click', onClick);
  document.addEventListener('keydown', onKeydown);
  window.addEventListener('resize', closeOnDesktop);
  close(false);

  return {
    open,
    close,
    toggle,
    isOpen,
    destroy() {
      document.removeEventListener('click', onClick);
      document.removeEventListener('keydown', onKeydown);
      window.removeEventListener('resize', closeOnDesktop);
      document.body.style.overflow = '';
    },
  };
}

let drawer: Drawer | undefined;

/** Singleton entry behind the seam; safe to call on every page render. */
export function initMobileMenu(options: DrawerOptions = {}): Drawer {
  if (!drawer) drawer = createDrawer(options);
  return drawer;
}

export function cleanupMobileMenu(): void {
  drawer?.destroy();
  drawer = undefined;
}

let drawerLifecycleRegistered = false;

/**
 * Deep drawer module: registers astro lifecycle once. Call explicitly
 * from Header; importing this module alone has no side effects.
 */
export function initDrawerLifecycle(): void {
  if (typeof document === 'undefined' || drawerLifecycleRegistered) return;
  drawerLifecycleRegistered = true;
  document.addEventListener('astro:before-preparation', cleanupMobileMenu);
  document.addEventListener('astro:after-swap', () => initMobileMenu());
  document.addEventListener('astro:page-load', () => initMobileMenu());
}
