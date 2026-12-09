# AiApprovalCard · 审批卡片

<!-- 由 bun scripts/generate-skill-component-reference.ts 生成。内容来源为 src/docs/components.ts。 -->

[返回组件索引](../components.md)

展示工具操作的授权请求。

**关键 API**　预览演示逐步更新数据或状态，点击「重新播放」可重新观察。实际应用由宿主传入增量结果。

先在宿主加载 `@xizhidev/design/styles.css` 和所选主题。用已安装版本的导出与类型确认示例，并按业务接入数据、回调和运行时。

```tsx
import { ApprovalCard } from "@xizhidev/design/ai-elements";

export function Example() {
  return (
    <ApprovalCard state="request" title="允许读取资料？" subtitle="资料助手请求访问项目文档" allowOnceLabel="仅允许一次" alwaysAllowLabel="始终允许" denyLabel="拒绝" />
  );
}
```

[Storybook · ai-approval-card](http://localhost:6007/?path=/docs/ai-approval-card--docs)
