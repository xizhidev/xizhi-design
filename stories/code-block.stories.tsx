import type { Meta, StoryObj } from '@storybook/react';
import { CodeBlock, CodeBlockContent, CodeBlockLine, useHighlightedCode } from "../src/index.js";

function Example() {
  const lines = useHighlightedCode("const status = 'ready';", 'typescript');
  return (
    <CodeBlock className="w-64">
      <CodeBlockContent lineNumbers>
        {lines.map((line, index) => <CodeBlockLine key={index}>{line}</CodeBlockLine>)}
      </CodeBlockContent>
    </CodeBlock>
  );
}

export default {
  id: 'ui-code-block',
  title: '基础组件/CodeBlock',
  component: CodeBlock,
  tags: ['autodocs', '!dev'],
} satisfies Meta;

export const Default: StoryObj = { name: '默认', render: Example };
