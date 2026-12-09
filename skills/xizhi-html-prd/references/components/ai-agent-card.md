# AiAgentCard · 智能体卡片

<!-- 由 bun scripts/generate-skill-component-reference.ts 生成。内容来源为 src/docs/components.ts。 -->

[返回组件索引](../components.md)

展示智能体名称、职责和状态。

**关键 API**　通过示例中的属性传入展示数据。

先在宿主加载 `@xizhidev/design/styles.css` 和所选主题。用已安装版本的导出与类型确认示例，并按业务接入数据、回调和运行时。

```tsx
import { AgentCard } from "@xizhidev/design/ai-elements";

export function Example() {
  return (
    <AgentCard name="资料助手" description="检索项目资料并整理摘要。" status="done" />
  );
}
```

[Storybook · ai-agent-card](http://localhost:6007/?path=/docs/ai-agent-card--docs)
