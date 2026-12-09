# AiMessageBranches · 消息分支

<!-- 由 bun scripts/generate-skill-component-reference.ts 生成。内容来源为 src/docs/components.ts。 -->

[返回组件索引](../components.md)

在同一条回复的不同版本之间切换。

**关键 API**　通过示例中的属性传入展示数据。

先在宿主加载 `@xizhidev/design/styles.css` 和所选主题。用已安装版本的导出与类型确认示例，并按业务接入数据、回调和运行时。

```tsx
import { useState } from "react";
import { MessageBranches } from "@xizhidev/design/ai-elements";

export function Example() {
  const [index, setIndex] = useState(0);
  return (
    <MessageBranches variants={["第一版回复。", "第二版回复。"]} index={index} onIndexChange={setIndex} previousLabel="上一版" nextLabel="下一版" />
  );
}
```

[Storybook · ai-message-branches](http://localhost:6007/?path=/docs/ai-message-branches--docs)
