import { mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { components, type ComponentDoc } from '../src/docs/components';

const targets = ['xizhi-design', 'xizhi-html-prd'].map(
  (skill) => new URL(`../skills/${skill}/references/`, import.meta.url),
);
const generated = '<!-- 由 bun scripts/generate-skill-component-reference.ts 生成。内容来源为 src/docs/components.ts。 -->';
const entries = Object.entries<ComponentDoc>(components).sort(([, first], [, second]) => first.id.localeCompare(second.id, 'en'));
// A Storybook page can document multiple exports. Give each export its own file.
const seenIds = new Set<string>();
const references = entries.map(([name, doc]) => {
  const suffix = seenIds.has(doc.id) ? name.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`) : '';
  seenIds.add(doc.id);
  return { name, doc, filename: `${doc.id}${suffix}.md` };
});
const groups: Record<string, string> = {
  ai: 'AI Element',
  foundation: '设计基础',
  knowledge: '知识图谱',
  motion: '动效',
  ui: '基础组件',
  workflow: '工作流',
};

function renderIndex() {
  const lines = [
    '# Xizhi Design 组件索引',
    '',
    generated,
    '',
    `收录 ${entries.length} 条入口。按组件名、中文名或 Storybook ID 查找，再打开对应文件查看导入、接口和示例。`,
    '',
  ];
  const byGroup = new Map<string, typeof references>();
  for (const reference of references) {
    const group = reference.doc.id.split('-')[0];
    const items = byGroup.get(group) ?? [];
    items.push(reference);
    byGroup.set(group, items);
  }
  for (const [group, items] of byGroup) {
    lines.push(`## ${groups[group] ?? group}`, '', ...items.map(({ name, doc, filename }) =>
      `- [${name} · ${doc.title}](components/${filename}) · \`${doc.id}\``,
    ), '');
  }
  return lines.join('\n');
}

function renderComponent(name: string, doc: ComponentDoc) {
  const fence = '`'.repeat(Math.max(3, ...Array.from(doc.code.matchAll(/`+/g), ([run]) => run.length + 1)));
  return [
    `# ${name} · ${doc.title}`,
    '',
    generated,
    '',
    '[返回组件索引](../components.md)',
    '',
    doc.description,
    '',
    `**关键 API**　${doc.api}`,
    '',
    ...(doc.composition ? [`**组合结构**　${doc.composition}`, ''] : []),
    '先在宿主加载 `@xizhidev/design/styles.css` 和所选主题。用已安装版本的导出与类型确认示例，并按业务接入数据、回调和运行时。',
    '',
    `${fence}tsx`,
    doc.code.trim(),
    fence,
    '',
    `[Storybook · ${doc.id}](http://localhost:6007/?path=/docs/${doc.id}--docs)`,
    '',
  ].join('\n');
}

const pages = new Map(references.map(({ name, doc, filename }) => [filename, renderComponent(name, doc)]));
if (pages.size !== entries.length) throw new Error('组件参考文件名必须唯一');

async function generateReference(target: URL) {
  const directory = new URL('components/', target);
  await mkdir(directory, { recursive: true });
  for (const file of await readdir(directory, { withFileTypes: true })) {
    if (!file.isFile() || !file.name.endsWith('.md') || pages.has(file.name)) continue;
    const url = new URL(encodeURIComponent(file.name), directory);
    if ((await readFile(url, 'utf8')).includes(generated)) await rm(url);
  }
  await Promise.all([
    writeFile(new URL('components.md', target), renderIndex()),
    ...Array.from(pages, ([name, content]) => writeFile(new URL(name, directory), content)),
  ]);
}

export async function checkComponentReferences() {
  const instruction = '请运行 bun scripts/generate-skill-component-reference.ts';
  async function checkFile(target: URL, expected: string) {
    const actual = await readFile(target, 'utf8').catch(() => undefined);
    if (actual !== expected) throw new Error(`Skill 参考缺失或过期（${target.pathname}）。${instruction}`);
  }
  for (const target of targets) {
    const directory = new URL('components/', target);
    await checkFile(new URL('components.md', target), renderIndex());
    await Promise.all(Array.from(pages, ([name, content]) => checkFile(new URL(name, directory), content)));
    for (const name of await readdir(directory)) {
      if (name.endsWith('.md') && !pages.has(name)) {
        const content = await readFile(new URL(encodeURIComponent(name), directory), 'utf8');
        if (content.includes(generated)) throw new Error(`Skill 参考已失效（${directory.pathname}${name}）。${instruction}`);
      }
    }
  }
}

if (import.meta.main) {
  if (process.argv.includes('--check')) await checkComponentReferences();
  else await Promise.all(targets.map(generateReference));
}
