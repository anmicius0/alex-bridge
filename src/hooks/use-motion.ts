/**
 * Deep motion module: word-stagger hero reveal + calm scroll reveals.
 * One interface (`initMotion`) owns splitting, observing, reduced-motion
 * and cleanup. Layout and pages call it; nothing else touches `.is-in`.
 */
export interface MotionOptions {
  wordSelector?: string;
  revealSelector?: string;
  threshold?: number;
  wordDelayStep?: number;
  maxWordDelay?: number;
}

const DEFAULTS: Required<MotionOptions> = {
  wordSelector: '[data-animate-words]',
  revealSelector: '.reveal:not(.is-in)',
  threshold: 0.15,
  wordDelayStep: 70,
  maxWordDelay: 700,
};

let revealObserver: IntersectionObserver | undefined;

function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

/** Splits `[data-animate-words]` headings into staggered `.animate-word` spans. Idempotent. */
export function splitWords(
  root: ParentNode = document,
  options: MotionOptions = {}
): void {
  const { wordSelector, wordDelayStep, maxWordDelay } = {
    ...DEFAULTS,
    ...options,
  };
  root.querySelectorAll(wordSelector).forEach((el) => {
    if (!(el instanceof HTMLElement) || el.dataset.wordsSplit) return;
    // Keep locality: only split plain-text headings, never destroy nested markup.
    if (el.children.length > 0) return;
    el.dataset.wordsSplit = 'true';
    const text = el.textContent || '';
    el.textContent = '';
    text
      .trim()
      .split(/\s+/)
      .forEach((word, i) => {
        const span = document.createElement('span');
        span.className = 'animate-word';
        span.textContent = word;
        span.style.transitionDelay = `${Math.min(i * wordDelayStep, maxWordDelay)}ms`;
        el.appendChild(span);
        el.appendChild(document.createTextNode(' '));
      });
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        el.querySelectorAll('.animate-word').forEach((w) =>
          w.classList.add('is-in')
        );
      });
    });
  });
}

/**
 * Reveals `.reveal` targets via IntersectionObserver. Disconnects any
 * previous observer first, so repeated inits never stack observers.
 * Returns a cleanup that disconnects the observer.
 */
export function initReveal(
  root: ParentNode = document,
  options: MotionOptions = {}
): () => void {
  const { revealSelector, threshold } = { ...DEFAULTS, ...options };
  revealObserver?.disconnect();
  revealObserver = undefined;

  const targets = [...root.querySelectorAll(revealSelector)];
  if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
    targets.forEach((t) => t.classList.add('is-in'));
    return () => {};
  }
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold }
  );
  revealObserver = observer;
  targets.forEach((t) => observer.observe(t));
  return () => {
    observer.disconnect();
    if (revealObserver === observer) revealObserver = undefined;
  };
}

/** One interface for the whole reveal system. Returns a combined cleanup. */
export function initMotion(
  root: ParentNode = document,
  options: MotionOptions = {}
): () => void {
  splitWords(root, options);
  return initReveal(root, options);
}

export function cleanupMotion(): void {
  revealObserver?.disconnect();
  revealObserver = undefined;
}

let motionLifecycleRegistered = false;

/**
 * Deep motion module: registers astro lifecycle once. Call explicitly
 * from Layout; importing this module alone has no side effects.
 */
export function initMotionLifecycle(): void {
  if (typeof document === 'undefined' || motionLifecycleRegistered) return;
  motionLifecycleRegistered = true;
  document.addEventListener('astro:before-preparation', cleanupMotion);
  document.addEventListener('astro:after-swap', () => initMotion());
  document.addEventListener('astro:page-load', () => initMotion());
}
