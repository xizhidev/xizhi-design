# ActivityLog · 执行轨迹

<!-- 由 bun scripts/generate-skill-component-reference.ts 生成。内容来源为 src/docs/components.ts。 -->

[返回组件索引](../components.md)

展示任务的步骤和运行状态。

**关键 API**　ActivityLogLine 支持 running、error、pending 状态，ActivityLogTitle 描述步骤。

先在宿主加载 `@xizhidev/design/styles.css` 和所选主题。用已安装版本的导出与类型确认示例，并按业务接入数据、回调和运行时。

```tsx
import { ActivityLog, ActivityLogLine, ActivityLogTitle } from "@xizhidev/design";

export function Example() {
  return (
    <ActivityLog className="w-64"><ActivityLogLine><ActivityLogTitle>已读取项目文档</ActivityLogTitle></ActivityLogLine><ActivityLogLine status="running"><ActivityLogTitle>正在生成摘要</ActivityLogTitle></ActivityLogLine></ActivityLog>
  );
}
```

[Storybook · ui-trace](http://localhost:6007/?path=/docs/ui-trace--docs)
