# AiTodoList · 待办清单

<!-- 由 bun scripts/generate-skill-component-reference.ts 生成。内容来源为 src/docs/components.ts。 -->

[返回组件索引](../components.md)

展示任务待办及完成情况。

**关键 API**　预览演示逐步更新数据或状态，点击「重新播放」可重新观察。实际应用由宿主传入增量结果。

先在宿主加载 `@xizhidev/design/styles.css` 和所选主题。用已安装版本的导出与类型确认示例，并按业务接入数据、回调和运行时。

```tsx
import { TodoList } from "@xizhidev/design/ai-elements";

export function Example() {
  return (
    <TodoList title="交付清单" items={[{ id: "1", text: "整理资料", status: "done" }, { id: "2", text: "生成报告", status: "active" }]} />
  );
}
```

[Storybook · ai-todo-list](http://localhost:6007/?path=/docs/ai-todo-list--docs)
