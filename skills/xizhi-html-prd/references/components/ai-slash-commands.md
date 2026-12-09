# AiSlashCommands · 斜杠命令

<!-- 由 bun scripts/generate-skill-component-reference.ts 生成。内容来源为 src/docs/components.ts。 -->

[返回组件索引](../components.md)

展示可从输入栏调用的命令，支持贴靠输入栏的浮层。

**关键 API**　会话输入框可直接配置 Composer 的 slashCommands。独立使用时，传入 popover 的 anchor、open 和 onOpenChange 使用浮层。菜单默认向上，空间不足时自动翻转并限高。collisionBoundary 可指定工作区边界。宿主通过输入触发、维护 activeName，并在 onSelect 中处理选中项。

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
