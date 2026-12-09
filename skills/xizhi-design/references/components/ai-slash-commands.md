# AiSlashCommands · 斜杠命令

<!-- 由 bun scripts/generate-skill-component-reference.ts 生成。内容来源为 src/docs/components.ts。 -->

[返回组件索引](../components.md)

展示可从输入栏调用的命令。

**关键 API**　通过示例中的属性传入展示数据。

先在宿主加载 `@xizhidev/design/styles.css` 和所选主题。用已安装版本的导出与类型确认示例，并按业务接入数据、回调和运行时。

```tsx
import { useState } from "react";
import { FileText } from "lucide-react";
import { SlashCommands } from "@xizhidev/design/ai-elements";

export function Example() {
  const [active, setActive] = useState("");
  return (
    <SlashCommands commands={[{ name: "summary", description: "整理当前会话", icon: FileText }]} activeName={active} onSelect={setActive} />
  );
}
```

[Storybook · ai-slash-commands](http://localhost:6007/?path=/docs/ai-slash-commands--docs)
