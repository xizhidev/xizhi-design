# AiQuestionFlow · 问答流程

<!-- 由 bun scripts/generate-skill-component-reference.ts 生成。内容来源为 src/docs/components.ts。 -->

[返回组件索引](../components.md)

分步收集用户的选项。

**关键 API**　预览演示逐步更新数据或状态，点击「重新播放」可重新观察。实际应用由宿主传入增量结果。

先在宿主加载 `@xizhidev/design/styles.css` 和所选主题。用已安装版本的导出与类型确认示例，并按业务接入数据、回调和运行时。

```tsx
import { QuestionFlow } from "@xizhidev/design/ai-elements";

export function Example() {
  return (
    <QuestionFlow questions={[{ id: "format", prompt: "你希望如何查看结果？", options: [{ id: "short", label: "摘要" }, { id: "full", label: "完整报告" }] }]} />
  );
}
```

[Storybook · ai-question-flow](http://localhost:6007/?path=/docs/ai-question-flow--docs)
