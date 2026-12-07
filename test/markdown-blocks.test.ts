import { expect, test } from 'bun:test';
import { scanMarkdownBlocks } from '../src/ai-elements/markdown-blocks.js';

const closedPrefix = '# 标题\n\n正文。\n\n';

test('seals independent blocks and leaves only the trailing text open', () => {
  const blocks = scanMarkdownBlocks(closedPrefix + '**流式', false);
  expect(blocks.map(({ raw, closed }) => [raw.trim(), closed])).toEqual([
    ['# 标题', true], ['正文。', true], ['**流式', false],
  ]);
});

test('retains lists with blank lines, table rows and setext headings as complete units', () => {
  const text = '标题\n===\n\n- 一\n\n  续行\n\n- 二\n\n| 名称 |\n| --- |\n| 甲 |\n\n尾段';
  expect(scanMarkdownBlocks(text, true).map(({ raw }) => raw.trim())).toEqual([
    '标题\n===', '- 一\n\n  续行\n\n- 二', '| 名称 |\n| --- |\n| 甲 |', '尾段',
  ]);
});

test('an unfinished fenced block stays open and a complete closing line seals it', () => {
  const prefix = '~~~mermaid\nA --> B\n\n';
  expect(scanMarkdownBlocks(prefix, false).at(-1)?.closed).toBe(false);
  expect(scanMarkdownBlocks(prefix + '~~~', false).at(-1)?.closed).toBe(false);
  expect(scanMarkdownBlocks(prefix + '~~~\n', false).at(-1)?.closed).toBe(true);
  expect(scanMarkdownBlocks(prefix, true).at(-1)?.closed).toBe(false);
});

test('resolves references and footnotes across otherwise independent blocks', () => {
  const text = '[帮助][ref]\n\n一段话[^1]\n\n[ref]: /help\n[^1]: 脚注。';
  expect(scanMarkdownBlocks(text, true).map(({ raw }) => raw)).toEqual([text]);
});

test('reuses the same closed AST after append and reparses only the live tail', async () => {
  const { readMarkdownAst } = await import('../src/ai-elements/markdown-ast.js');
  const cache = new Map();
  const before = scanMarkdownBlocks(closedPrefix + '**流', false);
  const after = scanMarkdownBlocks(closedPrefix + '**流式**', false);
  expect(readMarkdownAst(before[0], cache)).toBe(readMarkdownAst(after[0], cache));
  expect(readMarkdownAst(before[1], cache)).toBe(readMarkdownAst(after[1], cache));
  expect(readMarkdownAst(before[2], cache)).not.toBe(readMarkdownAst(after[2], cache));
  expect(cache.size).toBe(2);
});

test('preserves code literals and excludes unsafe links or executable Markdown HTML', async () => {
  const { readMarkdownAst } = await import('../src/ai-elements/markdown-ast.js');
  const text = '[link](javascript:alert%281%29)\n\n<script>test</script>\n\n~~~html\n<b>literal</b>\n~~~';
  const [block] = scanMarkdownBlocks(text, true);
  const { children } = readMarkdownAst(block, undefined);
  const serialized = JSON.stringify(children);
  expect(serialized).not.toContain('"tagName":"script"');
  expect(serialized).not.toContain('"href":"javascript:');
  expect(serialized).toContain('<b>literal</b>');
  expect(serialized).toContain('<script>test</script>');
});
