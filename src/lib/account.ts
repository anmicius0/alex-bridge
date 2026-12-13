/** Only allow same-site relative paths as redirect targets. */
export function safeNext(value: unknown, fallback = '/konto') {
  if (typeof value !== 'string') return fallback;
  if (!value.startsWith('/') || value.startsWith('//') || value.includes('\\'))
    return fallback;
  // Browsers drop tabs/newlines in URLs, so "/\t/evil.com" would become
  // "//evil.com". Resolve against a dummy origin and keep only same-origin paths.
  const base = 'http://same-origin.invalid';
  const url = new URL(value, base);
  if (url.origin !== base) return fallback;
  return `${url.pathname}${url.search}${url.hash}`;
}

export const loginHref = (next: string) =>
  `/konto/anmelden?next=${encodeURIComponent(next)}`;

export type FormState = {
  errors?: Record<string, string>;
  values?: Record<string, string>;
  message?: string;
};
