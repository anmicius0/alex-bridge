import { unified } from 'unified';
import remarkParse from 'remark-parse';
import remarkGfm from 'remark-gfm';
import remarkRehype from 'remark-rehype';
import rehypeRaw from 'rehype-raw';
import rehypeSanitize, { defaultSchema } from 'rehype-sanitize';
import rehypeReact from 'rehype-react';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { createElement, type ComponentPropsWithoutRef } from 'react';
import { Fragment, jsx, jsxs } from 'react/jsx-runtime';

const schema = {
  ...defaultSchema,
  tagNames: [...(defaultSchema.tagNames ?? []), 'small'],
};

const RED_SUITS = /([♥♦])/;

type HastNode = {
  type: string;
  value?: string;
  tagName?: string;
  properties?: Record<string, unknown>;
  children?: HastNode[];
};

function colourSuits(node: HastNode) {
  if (!node.children) return;
  node.children = node.children.flatMap((child): HastNode[] => {
    if (child.type !== 'text' || !child.value || !RED_SUITS.test(child.value))
      return (colourSuits(child), [child]);
    return child.value
      .split(RED_SUITS)
      .filter(Boolean)
      .map((part) =>
        RED_SUITS.test(part)
          ? {
              type: 'element',
              tagName: 'span',
              properties: { className: ['app-suit', 'app-suit--red'] },
              children: [{ type: 'text', value: part }],
            }
          : { type: 'text', value: part }
      );
  });
}

const rehypeColourSuits = () => colourSuits;

type Size = { width: number; height: number };
const sizeCache = new Map<string, Size | undefined>();

/** Reads width/height from a PNG, JPEG or WebP header; undefined if unknown. */
function parseImageSize(buf: Buffer): Size | undefined {
  if (buf.length > 24 && buf.toString('latin1', 1, 4) === 'PNG')
    return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
  if (buf.toString('latin1', 0, 4) === 'RIFF' && buf.length > 30) {
    const kind = buf.toString('latin1', 12, 16);
    if (kind === 'VP8X')
      return {
        width: buf.readUIntLE(24, 3) + 1,
        height: buf.readUIntLE(27, 3) + 1,
      };
    if (kind === 'VP8 ')
      return {
        width: buf.readUInt16LE(26) & 0x3fff,
        height: buf.readUInt16LE(28) & 0x3fff,
      };
    if (kind === 'VP8L') {
      const bits = buf.readUInt32LE(21);
      return {
        width: (bits & 0x3fff) + 1,
        height: ((bits >> 14) & 0x3fff) + 1,
      };
    }
    return undefined;
  }
  if (buf[0] === 0xff && buf[1] === 0xd8) {
    let offset = 2;
    while (offset + 9 < buf.length) {
      if (buf[offset] !== 0xff) return undefined;
      const marker = buf[offset + 1] as number;
      if (
        marker >= 0xc0 &&
        marker <= 0xcf &&
        ![0xc4, 0xc8, 0xcc].includes(marker)
      )
        return {
          height: buf.readUInt16BE(offset + 5),
          width: buf.readUInt16BE(offset + 7),
        };
      offset += 2 + buf.readUInt16BE(offset + 2);
    }
  }
  return undefined;
}

/** Intrinsic size of a local `/public` image; undefined when unreadable. */
function localImageSize(src: string): Size | undefined {
  if (!src.startsWith('/') || src.startsWith('//')) return undefined;
  if (sizeCache.has(src)) return sizeCache.get(src);
  let size: Size | undefined;
  try {
    const root = path.join(process.cwd(), 'public');
    const file = path.join(
      root,
      decodeURIComponent(src.split(/[?#]/)[0] ?? '')
    );
    if (file.startsWith(root + path.sep))
      size = parseImageSize(readFileSync(file).subarray(0, 64 * 1024));
  } catch {
    size = undefined;
  }
  if (size && (!size.width || !size.height)) size = undefined;
  sizeCache.set(src, size);
  return size;
}

function MarkdownImage({ src, alt, ...rest }: ComponentPropsWithoutRef<'img'>) {
  const size = typeof src === 'string' ? localImageSize(src) : undefined;
  return createElement('img', {
    ...rest,
    src,
    alt: alt ?? '',
    loading: 'lazy',
    decoding: 'async',
    ...size,
  });
}

export async function renderMarkdown(markdown: string) {
  const processor = unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkRehype, { allowDangerousHtml: true })
    .use(rehypeRaw)
    .use(rehypeSanitize, schema)
    .use(rehypeColourSuits);
  const file = await processor
    .use(rehypeReact, {
      Fragment,
      jsx,
      jsxs,
      components: { img: MarkdownImage },
    })
    .process(markdown);

  return file.result;
}
