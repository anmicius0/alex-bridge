import { unified } from 'unified';
import remarkParse from 'remark-parse';
import remarkGfm from 'remark-gfm';
import remarkRehype from 'remark-rehype';
import rehypeRaw from 'rehype-raw';
import rehypeSanitize, { defaultSchema } from 'rehype-sanitize';
import rehypeReact from 'rehype-react';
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

export async function renderMarkdown(
  markdown: string,
  { colourSuits: withSuits = false } = {}
) {
  const processor = unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkRehype, { allowDangerousHtml: true })
    .use(rehypeRaw)
    .use(rehypeSanitize, schema);
  if (withSuits) processor.use(rehypeColourSuits);
  const file = await processor
    .use(rehypeReact, { Fragment, jsx, jsxs })
    .process(markdown);

  return file.result;
}
