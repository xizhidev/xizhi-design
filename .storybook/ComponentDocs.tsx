import type { ComponentProps } from 'react';
import exampleSources from 'virtual:xizhi-example-source';
import { useDarkDocs } from './ThemeDocsContainer';
import { Canvas, Controls, Description, Primary, Source, Stories, Title, useOf } from '@storybook/blocks';
import { Tag } from "../src/components/tag.js";
import { ChartGallery } from '../stories/support-chart-gallery.js';
import { components } from '../src/docs/components.js';


function literalOptions(type: string | undefined): string[] {
  if (!type) return [];
  const values = [];
  for (const part of type.split('|')) {
    const value = part.trim();
    if (value === 'null' || value === 'undefined') continue;
    if (value === 'boolean') {
      values.push('true', 'false');
      continue;
    }
    const quoted = /^(?:"([^"\\]*)"|'([^'\\]*)')$/.exec(value);
    if (quoted) values.push(quoted[1] ?? quoted[2]);
    else if (/^(?:true|false|-?\d+(?:\.\d+)?)$/.test(value)) values.push(value);
    else return [];
  }
  return values;
}

function getOptions(type: string | undefined, options: unknown, inferred: unknown): string[] {
  const literals = literalOptions(type);
  if (literals.length) return [...new Set(literals)];
  // Storybook copies enum metadata into controls. Only explicit controls may
  // provide unquoted options, for example when a prop uses a named enum type.
  if (!Array.isArray(options) || options === inferred) return [];
  const values = options.filter((option) =>
    typeof option === 'string' || typeof option === 'boolean' || typeof option === 'number');
  return [...new Set(values.map(String))];
}

function ComponentApi() {
  const { story } = useOf('story', ['story']);
  const rows = Object.entries(story.argTypes).filter(([, arg]) => !arg.table?.disable);
  if (!rows.length) return null;

  return (
    <div className="component-api">
      <table>
        <thead>
          <tr><th scope="col">参数</th><th scope="col">类型</th><th scope="col">可选值</th><th scope="col">默认值</th><th scope="col">说明</th></tr>
        </thead>
        <tbody>
          {rows.map(([name, arg]) => {
            const type = arg.table?.type?.summary ?? arg.type?.name;
            const enumValues = arg.type?.name === 'enum' ? arg.type.value : undefined;
            const options = getOptions(type, arg.options, enumValues);
            return (
              <tr key={name}>
                <th scope="row"><code>{name}</code>{arg.type?.required && <small> 必填</small>}</th>
                <td>{type ? <code>{type}</code> : '—'}</td>
                <td>{options.length ? (
                  <ul className="component-api-options">
                    {options.map((option) => (
                      <li key={option}><Tag>{option === '' ? '""' : option}</Tag></li>
                    ))}
                  </ul>
                ) : '—'}</td>
                <td>{arg.table?.defaultValue?.summary ?? '—'}</td>
                <td>{arg.description && /[\u3400-\u9fff]/.test(arg.description) ? arg.description : '—'}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

function sourceFor(id: string) {
  const code = exampleSources[id];
  return code ? { code, language: 'tsx' as const } : undefined;
}

function ExampleCanvas({ of, layout }: { of: ComponentProps<typeof Canvas>['of']; layout?: 'padded' }) {
  const { story: example } = useOf(of, ['story']);
  const authored = example.parameters.docs?.source?.code;
  const source = typeof authored === 'string' && /\bexport\s/.test(authored)
    ? { code: authored, language: 'tsx' as const }
    : sourceFor(example.id);
  return <Canvas of={of} source={source} sourceState={source ? 'hidden' : 'none'} layout={layout} />;
}


export function ComponentDocs() {
  const dark = useDarkDocs();
  const { story } = useOf('story', ['story']);
  const { csfFile } = useOf('meta', ['meta']);
  const doc = Object.values(components).find(({ id }) => id === story.componentId);
  const otherStories = Object.values(csfFile.stories).filter(({ id }) => id !== story.id);
  const workExample = story.title.startsWith('AI Element/')
    ? otherStories.find(({ id }) => id.endsWith('--work-example'))
    : undefined;
  const caseStories = story.componentId === 'ai-generative-ui'
    ? otherStories.filter(({ id }) => id.startsWith('ai-generative-ui--case-'))
    : [];
  const examples = otherStories.filter((example) => !example.id.endsWith('--work-example') && !caseStories.includes(example) && !example.moduleExport.tags?.includes('test-only'));

  if (!doc) return <><Title /><Description /><Primary /><Controls /><Stories /></>;

  return (
    <article className={doc.id === 'ui-chart' ? 'component-guide chart-container-guide' : 'component-guide'}>
      <Title>{doc.title}</Title>
      <p>{doc.description}</p>
      {doc.id === 'ui-chart' && <ChartGallery />}

      <section className="component-guide-preview" aria-labelledby="preview">
        <h2 id="preview">交互预览</h2>
        <ExampleCanvas of={story.moduleExport} />
      </section>

      {workExample && (
        <section>
          <h2 id={workExample.id}>助手对话示例</h2>
          <ExampleCanvas of={workExample.moduleExport} layout="padded" />
        </section>
      )}

      {caseStories.length > 0 && (
        <section>
          <h2 id="case-gallery">案例收藏</h2>
          <ul className="generative-case-gallery">
            {caseStories.map(({ id, name }) => (
              <li key={id}><a href={`./?path=/story/${id}`} target="_top">{name}</a></li>
            ))}
          </ul>
        </section>
      )}

      <h2 id="basic-usage">基础用法</h2>
      <p>如果应用还没有加载组件样式，请先在入口导入 <code>@xizhidev/design/styles.css</code>。</p>
      <Source dark={dark} language="tsx" code={exampleSources[story.id] ?? doc.code} />

      {'composition' in doc && doc.composition && (
        <>
          <h2 id="composition">组件结构</h2>
          <Source dark={dark} language="text" code={doc.composition} />
        </>
      )}

      {examples.length > 0 && <h2 id="examples">常用场景</h2>}
      {examples.map((example) => (
        <section key={example.id}>
          <h3 id={example.id}>{example.name}</h3>
          <ExampleCanvas of={example.moduleExport} />
        </section>
      ))}

      <h2 id="api-reference">API 参考</h2>
      <p>{doc.api}</p>
      <ComponentApi />
    </article>
  );
}
