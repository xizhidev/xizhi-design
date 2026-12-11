import type { Root, RootContent } from 'hast';
import rehypeSanitize, { defaultSchema } from 'rehype-sanitize';
import remend from 'remend';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import remarkParse from 'remark-parse';
import remarkRehype from 'remark-rehype';
import { unified } from 'unified';
import type { MarkdownBlock } from './markdown-blocks.js';

export type MarkdownLinkTransform = (href: string) => string | undefined;

const processor = unified()
  .use(remarkParse)
  .use(remarkGfm)
  .use(remarkMath)
  .use(remarkRehype, { allowDangerousHtml: true })
  .use(() => (tree: Root, file) => {
    const transformLinkHref = file.data.transformLinkHref as MarkdownLinkTransform | undefined;
    function prepareNodes(children: RootContent[]) {
      children.forEach((child, index) => {
        if (child.type === 'raw') children[index] = { type: 'text', value: child.value };
        if (child.type !== 'element') return;
        if (child.tagName === 'a' && typeof child.properties.href === 'string' && transformLinkHref) {
          const href = transformLinkHref(child.properties.href);
          if (href === undefined) delete child.properties.href;
          else child.properties.href = href;
        }
        prepareNodes(child.children);
      });
    }
    prepareNodes(tree.children);
  })
  .use(rehypeSanitize, {
    ...defaultSchema,
    // All source HTML is text. IDs can only come from the Markdown compiler.
    clobberPrefix: '',
    attributes: {
      ...defaultSchema.attributes,
      code: [['className', /^language-./, 'math-inline', 'math-display']],
    },
  })
  .freeze();

export type MarkdownAstCache = Map<number, { raw: string; tree: Root }>;

export function readMarkdownAst(block: MarkdownBlock, cache: MarkdownAstCache | undefined, idPrefix = '', transformLinkHref?: MarkdownLinkTransform): Root {
  const cached = block.closed ? cache?.get(block.hash) : undefined;
  if (cached?.raw === block.raw) return cached.tree;

  const text = block.closed ? block.raw : remend(block.raw, {
    images: false,
    linkMode: 'text-only',
    katex: false,
  });
  const tree = processor.runSync(processor.parse(text), { data: { transformLinkHref } });
  if (idPrefix) scopeFootnotes(tree.children, idPrefix);
  if (block.closed) cache?.set(block.hash, { raw: block.raw, tree });
  return tree;
}

function scopeFootnotes(children: RootContent[], prefix: string) {
  for (const node of children) {
    if (node.type !== 'element') continue;
    const { properties } = node;
    if (typeof properties.id === 'string') properties.id = prefix + properties.id;
    if (typeof properties.href === 'string' && properties.href.startsWith('#user-content-fn')) {
      properties.href = '#' + prefix + properties.href.slice(1);
    }
    if (Array.isArray(properties.ariaDescribedBy)) {
      properties.ariaDescribedBy = properties.ariaDescribedBy.map((id) => prefix + id);
    }
    scopeFootnotes(node.children, prefix);
  }
}
