import type { StoryObj } from '@storybook/react';
import type { ComponentType } from 'react';

export function apiCase(name: string, exportName: string, Preview: ComponentType, source: string): StoryObj {
  const declaration = `export function ${exportName}(`;
  const start = source.indexOf(declaration);
  const end = source.indexOf('\n}', start);
  if (start < 0 || end < 0) throw new Error(`Missing source for ${name}`);

  const imports = source.slice(0, source.indexOf('export function ')).trim();
  return {
    name,
    render: () => <Preview />,
    parameters: { docs: { source: { code: `${imports}\n\n${source.slice(start, end + 2)}`, language: 'tsx' } } },
  };
}
