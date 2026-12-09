# AiToolTimeline · 工具时间线

<!-- 由 bun scripts/generate-skill-component-reference.ts 生成。内容来源为 src/docs/components.ts。 -->

[返回组件索引](../components.md)

按顺序展示工具执行步骤。

**关键 API**　通过示例中的属性传入展示数据。

先在宿主加载 `@xizhidev/design/styles.css` 和所选主题。用已安装版本的导出与类型确认示例，并按业务接入数据、回调和运行时。

```tsx
import { useState } from "react";
import { FileText } from "lucide-react";
import { ToolTimeline } from "@xizhidev/design/ai-elements";

export function Example() {
  const [open, setOpen] = useState(true);
  return (
    <ToolTimeline steps={[{ verb: "读取", chip: "会议纪要", icon: FileText }]} visibleSteps={1} streaming={false} open={open} onOpenChange={setOpen} restingLabel="查看步骤" activeLabel="正在处理" stats={[]} />
  );
}
```

[Storybook · ai-tool-timeline](http://localhost:6007/?path=/docs/ai-tool-timeline--docs)
