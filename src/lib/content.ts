/** Images and excerpts are derived from the Markdown body to keep content metadata small. */
export function getBodyImages(body?: string): string[] {
  const imagePattern = /!\[[^\]]*\]\(\s*(?:<([^>]+)>|([^\s)]+))(?:\s+["'][^"']*["'])?\s*\)/g;
  return [...(body ?? '').matchAll(imagePattern)].map((match) => (match[1] ?? match[2] ?? '').trim()).filter(Boolean);
}

export function getBodyExcerpt(body?: string, maxLength = 180): string | undefined {
  const text = (body ?? '')
    .replace(/!\[[^\]]*\]\(\s*(?:<[^>]+>|[^\s)]+)(?:\s+["'][^"']*["'])?\s*\)/g, '')
    .replace(/<[^>]*>/g, ' ')
    .replace(/[`*_>#|]/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();
  if (!text) return undefined;
  return text.length > maxLength ? `${text.slice(0, maxLength).trimEnd()}…` : text;
}
