# ScrollArea · 滚动区域

<!-- 由 bun scripts/generate-skill-component-reference.ts 生成。内容来源为 src/docs/components.ts。 -->

[返回组件索引](../components.md)

为超出边界的内容提供滚动。

**关键 API**　用 className 设置容器高度或宽度。需要横向滚动条时可使用 ScrollBar。消息列表使用 ScrollArea.MessageProvider 搭配 Messages、MessageViewport、MessageContent、MessageItem 和 MessageButton。

先在宿主加载 `@xizhidev/design/styles.css` 和所选主题。用已安装版本的导出与类型确认示例，并按业务接入数据、回调和运行时。

```tsx
import { ScrollArea } from '@xizhidev/design';

export function Example() {
  return (
    <ScrollArea className="h-32">
      {Array.from({ length: 20 }, (_, index) => <p key={index}>记录 {index + 1}</p>)}
    </ScrollArea>
  );
}
```

[Storybook · ui-scrollarea](http://localhost:6007/?path=/docs/ui-scrollarea--docs)
