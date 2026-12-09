# AiMessageQueue · 消息队列

<!-- 由 bun scripts/generate-skill-component-reference.ts 生成。内容来源为 src/docs/components.ts。 -->

[返回组件索引](../components.md)

在 Composer 正上方展示当前处理的请求和待发送消息。

**关键 API**　在 Composer 上方显示可折叠队列，悬停或键盘聚焦时显示操作。宿主通过 running 和 queued 提供状态，onSendNow 请求立即发送，onPrioritize 调整下一条的顺序，onEdit 可切换到 Composer 编辑，onCancel 移除待发送项。回调收到消息 ID，发送与编辑策略由宿主处理。

先在宿主加载 `@xizhidev/design/styles.css` 和所选主题。用已安装版本的导出与类型确认示例，并按业务接入数据、回调和运行时。

```tsx
import { MessageQueue } from "@xizhidev/design/ai-elements";

export function Example() {
  return (
    <MessageQueue running="总结会议" queued={[{ id: "1", text: "整理后续计划" }]} runningLabel="处理中" queuedLabel="待发送" sendsLabel="当前任务结束后发送" />
  );
}
```

[Storybook · ai-message-queue](http://localhost:6007/?path=/docs/ai-message-queue--docs)
