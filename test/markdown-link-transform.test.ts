import { expect, test } from 'bun:test';
import { readMarkdownAst } from '../src/ai-elements/markdown-ast.js';
import { scanMarkdownBlocks } from '../src/ai-elements/markdown-blocks.js';

test('rewrites Markdown anchors before applying the default sanitizer', () => {
  const [block] = scanMarkdownBlocks(
    '[产物](sandbox:/mnt/data/report.pdf) [网页](https://example.com) [无效](javascript:invalid) ![图片](sandbox:/image.png)',
    true,
  );
  const seen: string[] = [];
  const tree = readMarkdownAst(block!, undefined, '', href => {
    seen.push(href);
    if (href.startsWith('sandbox:')) return '/artifacts/report.pdf';
    if (href.startsWith('https:')) return 'javascript:invalid';
    return href;
  });
  expect(seen).toEqual(['sandbox:/mnt/data/report.pdf', 'https://example.com', 'javascript:invalid']);
  const paragraph = tree.children[0];
  if (paragraph?.type !== 'element') throw new Error('Expected a paragraph');
  expect(paragraph.children.flatMap(node => node.type === 'element' ? [node.properties] : [])).toEqual([
    { href: '/artifacts/report.pdf' }, {}, {}, { alt: '图片' },
  ]);
});
