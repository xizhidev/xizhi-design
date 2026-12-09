# AiMermaidDiagram · 流程图渲染

<!-- 由 bun scripts/generate-skill-component-reference.ts 生成。内容来源为 src/docs/components.ts。 -->

[返回组件索引](../components.md)

将流程图语法渲染为可缩放图形。

**关键 API**　通过示例中的属性传入展示数据。

先在宿主加载 `@xizhidev/design/styles.css` 和所选主题。用已安装版本的导出与类型确认示例，并按业务接入数据、回调和运行时。

```tsx
import { MermaidDiagram } from "@xizhidev/design/ai-elements";

export function Example() {
  return (
    <MermaidDiagram code={"graph LR\n A[收集资料] --> B[生成报告]"} />
  );
}
```

[Storybook · ai-mermaid-diagram](http://localhost:6007/?path=/docs/ai-mermaid-diagram--docs)
