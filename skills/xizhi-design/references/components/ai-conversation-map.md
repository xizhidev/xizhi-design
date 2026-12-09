# AiConversationMap · 会话地图

<!-- 由 bun scripts/generate-skill-component-reference.ts 生成。内容来源为 src/docs/components.ts。 -->

[返回组件索引](../components.md)

在长会话的侧边按轮次定位消息。每个标记对应一条用户消息及其回复，可以先预览摘要，再跳到消息所在位置。

**关键 API**　entries 使用消息 ID 关联锚点，activeId 和 visibleIds 由消息区的滚动状态提供，onSelect 负责滚动到对应消息，可用平滑滚动并遵循减少动态效果设置。传入 onBookmarkChange 显示收藏按钮，bookmarkedIds 控制已收藏项，收藏圆点始终显示在对应锚点旁。聚焦锚点后按 B 可切换收藏。单轮回复里的工具步骤可用 ToolTimeline 展示。

先在宿主加载 `@xizhidev/design/styles.css` 和所选主题。用已安装版本的导出与类型确认示例，并按业务接入数据、回调和运行时。

```tsx
import { useRef, useState } from "react";
import { ConversationMap } from "@xizhidev/design/ai-elements";

const turns = [
  { id: "agenda", title: "帮我列一份项目启动会议程。", preview: "确认目标、分工和里程碑。" },
  { id: "risks", title: "这次上线有哪些风险？", preview: "关注联调、迁移和回滚。" },
];

export function Example() {
  const anchors = useRef(new Map<string, HTMLElement>());
  const [activeId, setActiveId] = useState(turns[0].id);

  return (
    <div style={{ display: "flex", gap: 12 }}>
      <ConversationMap entries={turns} activeId={activeId} side="right" onSelect={(id) => {
        anchors.current.get(id)?.scrollIntoView({ block: "nearest" });
        setActiveId(id);
      }} />
      <div style={{ flex: 1, maxHeight: 160, overflowY: "auto" }}>
        {turns.map(({ id, title, preview }) => (
          <section key={id} ref={(node) => {
            if (node) anchors.current.set(id, node);
            else anchors.current.delete(id);
          }} style={{ minHeight: 160 }}>
            <strong>{title}</strong>
            <p>{preview}</p>
          </section>
        ))}
      </div>
    </div>
  );
}
```

[Storybook · ai-conversation-map](http://localhost:6007/?path=/docs/ai-conversation-map--docs)
