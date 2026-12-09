# AiReasoning · 推理过程

<!-- 由 bun scripts/generate-skill-component-reference.ts 生成。内容来源为 src/docs/components.ts。 -->

[返回组件索引](../components.md)

将推理文本放入可展开区域。

**关键 API**　variant 设为 ghost 可使用透明、无边框的样式，defaultOpen 控制初始是否展开。触发器标题保持单行，宽度不足时显示省略号。

先在宿主加载 `@xizhidev/design/styles.css` 和所选主题。用已安装版本的导出与类型确认示例，并按业务接入数据、回调和运行时。

```tsx
import { Reasoning, ReasoningTrigger, ReasoningContent, ReasoningText } from "@xizhidev/design/ai-elements";

export function Example() {
  return (
    <Reasoning variant="ghost" defaultOpen><ReasoningTrigger label="查看推理" /><ReasoningContent><ReasoningText>先检查输入，再比较可用方案。</ReasoningText></ReasoningContent></Reasoning>
  );
}
```

[Storybook · ai-reasoning](http://localhost:6007/?path=/docs/ai-reasoning--docs)
