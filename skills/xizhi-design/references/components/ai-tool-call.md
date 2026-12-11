# AiToolCall · 工具调用

<!-- 由 bun scripts/generate-skill-component-reference.ts 生成。内容来源为 src/docs/components.ts。 -->

[返回组件索引](../components.md)

展开查看工具请求和结果，并展示运行状态。

**关键 API**　运行中可用 elapsedLabel 传入格式化后的耗时。保持同一次调用的 React key 稳定，更新耗时会保留同一个运行圆环。结果保留换行，可通过 data-slot=tool-call-result 定制样式。

先在宿主加载 `@xizhidev/design/styles.css` 和所选主题。用已安装版本的导出与类型确认示例，并按业务接入数据、回调和运行时。

```tsx
import { useState } from "react";
import { ToolCall } from "@xizhidev/design/ai-elements";

export function Example() {
  const [open, setOpen] = useState(true);
  return (
    <ToolCall label="读取资料" activeLabel="正在读取" query="会议纪要" request="查找项目会议记录" result="找到一份会议纪要。" running elapsedLabel="已运行 8 秒" open={open} onOpenChange={setOpen} />
  );
}
```

[Storybook · ai-tool-call](http://localhost:6007/?path=/docs/ai-tool-call--docs)
