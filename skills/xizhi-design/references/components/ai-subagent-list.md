# AiSubagentList · 子智能体列表

<!-- 由 bun scripts/generate-skill-component-reference.ts 生成。内容来源为 src/docs/components.ts。 -->

[返回组件索引](../components.md)

显示各子任务的执行状态。

**关键 API**　预览演示逐步更新数据或状态，点击「重新播放」可重新观察。实际应用由宿主传入增量结果。

先在宿主加载 `@xizhidev/design/styles.css` 和所选主题。用已安装版本的导出与类型确认示例，并按业务接入数据、回调和运行时。

```tsx
import { SubagentList } from "@xizhidev/design/ai-elements";

export function Example() {
  return (
    <SubagentList title="协作成员" agents={[{ name: "检索助手", status: "done" }, { name: "摘要助手", status: "running" }]} />
  );
}
```

[Storybook · ai-subagent-list](http://localhost:6007/?path=/docs/ai-subagent-list--docs)
