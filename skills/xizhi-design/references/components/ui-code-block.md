# CodeBlock · 代码块

<!-- 由 bun scripts/generate-skill-component-reference.ts 生成。内容来源为 src/docs/components.ts。 -->

[返回组件索引](../components.md)

显示代码片段、语言高亮和复制操作。

**关键 API**　通过 useHighlightedCode 选择语言和生成高亮内容，CodeBlockCopyButton 可复制原始文本。

先在宿主加载 `@xizhidev/design/styles.css` 和所选主题。用已安装版本的导出与类型确认示例，并按业务接入数据、回调和运行时。

```tsx
import { CodeBlock, CodeBlockContent, CodeBlockLine, useHighlightedCode } from "@xizhidev/design";

export function Example() {
  const lines = useHighlightedCode("const status = 'ready';", 'typescript');
  return (
    <CodeBlock className="w-64">
      <CodeBlockContent lineNumbers>
        {lines.map((line, index) => <CodeBlockLine key={index}>{line}</CodeBlockLine>)}
      </CodeBlockContent>
    </CodeBlock>
  );
}
```

[Storybook · ui-code-block](http://localhost:6007/?path=/docs/ui-code-block--docs)
