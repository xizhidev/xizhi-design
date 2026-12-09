# AiRunActivity · 运行活动

<!-- 由 bun scripts/generate-skill-component-reference.ts 生成。内容来源为 src/docs/components.ts。 -->

[返回组件索引](../components.md)

汇总回复生成时的说明和工具活动。

**关键 API**　组件可单独折叠，默认收起。defaultOpen 指定初始状态，open 和 onOpenChange 用于外部控制。durationLabel 可显示耗时。status 为 running 时，运行摘要及收起后的最新步骤会显示流光。entries 的 content 可以嵌入独立折叠的 ToolGroup，收起外层后保留内层状态。

先在宿主加载 `@xizhidev/design/styles.css` 和所选主题。用已安装版本的导出与类型确认示例，并按业务接入数据、回调和运行时。

```tsx
import { useState } from "react";
import { RunActivity } from "@xizhidev/design/ai-elements";

export function Example() {
  const [open, setOpen] = useState(true);
  return (
    <RunActivity status="complete" statusLabel="已完成" entries={[{ id: "1", kind: "commentary", label: "查找资料", content: "已读取会议记录。" }]} open={open} onOpenChange={setOpen} />
  );
}
```

[Storybook · ai-run-activity](http://localhost:6007/?path=/docs/ai-run-activity--docs)
