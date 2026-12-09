# AiShikiHighlighter · 代码高亮

<!-- 由 bun scripts/generate-skill-component-reference.ts 生成。内容来源为 src/docs/components.ts。 -->

[返回组件索引](../components.md)

使用 Shiki 为代码着色，也是 MarkdownText 的默认代码高亮器。

**关键 API**　传入 code 和 language 即可独立展示代码。streaming 为 true 时显示纯文本，结束后再高亮。

先在宿主加载 `@xizhidev/design/styles.css` 和所选主题。用已安装版本的导出与类型确认示例，并按业务接入数据、回调和运行时。

```tsx
import { ShikiHighlighter } from "@xizhidev/design/ai-elements";

export function Example() {
  return (
    <ShikiHighlighter code={"const title = '会议记录';"} language="typescript" />
  );
}
```

[Storybook · ai-shiki-highlighter](http://localhost:6007/?path=/docs/ai-shiki-highlighter--docs)
