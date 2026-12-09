# AiMessageActions · 消息操作

<!-- 由 bun scripts/generate-skill-component-reference.ts 生成。内容来源为 src/docs/components.ts。 -->

[返回组件索引](../components.md)

助手消息默认显示复制、点赞和点踩。用户消息默认只显示复制，可选编辑和时间。

**关键 API**　按钮悬停或键盘聚焦会显示 Tooltip。传入 timestamp 或 timestampLabel 后，悬停操作区或聚焦按钮时会在操作栏末尾显示时间，触屏下直接显示。设置 showTimestamp={false} 可关闭时间且不占位。外层消息加 group/message 后，悬停整条消息也能显示时间。onReadAloud 和 onShare 分别启用朗读和分享入口。提供 onBranch 时，更多菜单仅显示「在新对话中分支」。单独提供 onMore 时，可由宿主自行处理更多按钮。设置 variant 为 user 可将操作栏右对齐，按时间、复制、编辑的顺序排列。传入 onEdit 才显示编辑按钮，由宿主控制编辑和发送。

先在宿主加载 `@xizhidev/design/styles.css` 和所选主题。用已安装版本的导出与类型确认示例，并按业务接入数据、回调和运行时。

```tsx
import { useState } from "react";
import { MessageActions } from "@xizhidev/design/ai-elements";

export function Example() {
  const [copied, setCopied] = useState(false);
  const [reaction, setReaction] = useState<"up" | "down" | null>(null);
  return (
    <MessageActions copied={copied} onCopy={() => setCopied(true)} onReactionChange={setReaction} reaction={reaction} copyLabel="复制回复" copiedLabel="已复制" helpfulLabel="有帮助" unhelpfulLabel="没有帮助" />
  );
}
```

[Storybook · ai-message-actions](http://localhost:6007/?path=/docs/ai-message-actions--docs)
