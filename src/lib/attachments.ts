import { stat } from 'node:fs/promises';
import path from 'node:path';

/** `PDF, 998 KB` for a file under `public/`: KB below 1 MB, MB from there. */
export async function getAttachmentMeta(href: string) {
  const { size } = await stat(path.join(process.cwd(), 'public', href));
  const type = path.extname(href).slice(1).toUpperCase();
  const kilobytes = Math.max(1, Math.round(size / 1024));
  const label =
    kilobytes < 1024
      ? `${kilobytes} KB`
      : `${(size / 1024 ** 2).toLocaleString('de-DE', { maximumFractionDigits: 2 })} MB`;
  return `${type}, ${label}`;
}
