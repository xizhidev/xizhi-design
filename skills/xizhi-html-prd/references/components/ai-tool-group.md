# AiToolGroup · 工具组

<!-- 由 bun scripts/generate-skill-component-reference.ts 生成。内容来源为 src/docs/components.ts。 -->

[返回组件索引](../components.md)

汇总同组工具及其执行状态。

**关键 API**　组件可单独折叠，默认收起。defaultOpen 指定初始状态，open 和 onOpenChange 用于外部控制。presentation 默认 card，也可用 inline 将工具组嵌入运行记录。

先在宿主加载 `@xizhidev/design/styles.css` 和所选主题。用已安装版本的导出与类型确认示例，并按业务接入数据、回调和运行时。

```tsx
import { useState } from "react";
import { ToolGroup } from "@xizhidev/design/ai-elements";

export function Example() {
  const [open, setOpen] = useState(true);
  return (
    <ToolGroup label="资料检索" tools={[{ id: "1", name: "搜索", target: "项目资料", state: "done" }]} open={open} onOpenChange={setOpen} />
  );
}
```

[Storybook · ai-tool-group](http://localhost:6007/?path=/docs/ai-tool-group--docs)
