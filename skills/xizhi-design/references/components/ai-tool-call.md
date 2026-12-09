# AiToolCall · 工具调用

<!-- 由 bun scripts/generate-skill-component-reference.ts 生成。内容来源为 src/docs/components.ts。 -->

[返回组件索引](../components.md)

展开查看工具的请求与结果。

**关键 API**　通过示例中的属性传入展示数据。

先在宿主加载 `@xizhidev/design/styles.css` 和所选主题。用已安装版本的导出与类型确认示例，并按业务接入数据、回调和运行时。

```tsx
import { useState } from "react";
import { ToolCall } from "@xizhidev/design/ai-elements";

export function Example() {
  const [open, setOpen] = useState(true);
  return (
    <ToolCall label="读取资料" activeLabel="正在读取" query="会议纪要" request="查找项目会议记录" result="找到一份会议纪要。" running={false} open={open} onOpenChange={setOpen} />
  );
}
```

[Storybook · ai-tool-call](http://localhost:6007/?path=/docs/ai-tool-call--docs)
