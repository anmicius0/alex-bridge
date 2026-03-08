let initialized = false;
let returnFocusTo: HTMLElement | null = null;

function menu(): HTMLElement | null {
  return document.getElementById('menu-content');
}

function setOpen(open: boolean, restoreFocus = true): void {
  const panel = menu();
  const trigger = document.getElementById('menu-open');
  if (!panel || !trigger) return;

  panel.classList.toggle('is-open', open);
  panel.setAttribute('aria-hidden', String(!open));
  panel.toggleAttribute('inert', !open);
  trigger.setAttribute('aria-expanded', String(open));
  document.body.style.overflow = open ? 'hidden' : '';

  if (open) {
    returnFocusTo = trigger;
    panel.querySelector<HTMLElement>('#menu-close')?.focus();
  } else if (restoreFocus) {
    (returnFocusTo || trigger).focus();
    returnFocusTo = null;
  }
}

function onClick(event: MouseEvent): void {
  const target = event.target as HTMLElement | null;
  if (!target) return;
  if (target.closest('#menu-open')) {
    event.preventDefault();
    setOpen(true);
  } else if (target.closest('#menu-close')) {
    event.preventDefault();
    setOpen(false);
  } else if (target.closest('#menu-content a')) {
    setOpen(false);
  }
}

function onKeydown(event: KeyboardEvent): void {
  const panel = menu();
  if (!panel?.classList.contains('is-open')) return;
  if (event.key === 'Escape') {
    event.preventDefault();
    setOpen(false);
    return;
  }
  if (event.key !== 'Tab') return;
  const focusable = [...panel.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')];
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

export function initMobileMenu(): void {
  if (initialized) return;
  initialized = true;
  document.addEventListener('click', onClick);
  document.addEventListener('keydown', onKeydown);
  if (menu()) setOpen(false, false);
  window.addEventListener('resize', closeOnDesktop);
}

function closeOnDesktop(): void {
  if (window.innerWidth >= 1024 && menu()?.classList.contains('is-open')) setOpen(false, false);
}

function cleanupMobileMenu(): void {
  if (!initialized) return;
  document.removeEventListener('click', onClick);
  document.removeEventListener('keydown', onKeydown);
  window.removeEventListener('resize', closeOnDesktop);
  document.body.style.overflow = '';
  initialized = false;
}

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initMobileMenu, { once: true });
  else initMobileMenu();
  document.addEventListener('astro:before-preparation', cleanupMobileMenu);
  document.addEventListener('astro:after-swap', initMobileMenu);
  document.addEventListener('astro:page-load', initMobileMenu);
}
