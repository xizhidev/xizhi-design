# AiAgentPlan · 智能体计划

<!-- 由 bun scripts/generate-skill-component-reference.ts 生成。内容来源为 src/docs/components.ts。 -->

[返回组件索引](../components.md)

列出计划步骤并标记当前进度。

**关键 API**　通过示例中的属性传入展示数据。

先在宿主加载 `@xizhidev/design/styles.css` 和所选主题。用已安装版本的导出与类型确认示例，并按业务接入数据、回调和运行时。

```tsx
import { AgentPlan } from "@xizhidev/design/ai-elements";

export function Example() {
  return (
    <AgentPlan title="整理项目资料" steps={["查找文档", "提取要点", "生成摘要"]} activeIndex={1} />
  );
}
```

[Storybook · ai-agent-plan](http://localhost:6007/?path=/docs/ai-agent-plan--docs)
