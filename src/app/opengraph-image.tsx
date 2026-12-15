import { ogContentType, ogSize, renderOgImage } from '@lib/og';
import { siteName } from '@lib/site';

export const alt = siteName;
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOgImage({ title: siteName, brand: false });
}
