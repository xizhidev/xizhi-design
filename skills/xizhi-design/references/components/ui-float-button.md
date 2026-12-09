# FloatButton · 悬浮按钮

<!-- 由 bun scripts/generate-skill-component-reference.ts 生成。内容来源为 src/docs/components.ts。 -->

[返回组件索引](../components.md)

在页面或指定容器上方提供常用操作入口。

**关键 API**　默认固定在视口右下方。设置 draggable 可用鼠标或触摸拖动，拖动结束不会触发点击。position 设为 absolute 时，按钮定位在最近的定位容器内。只有图标时请传入 aria-label。

先在宿主加载 `@xizhidev/design/styles.css` 和所选主题。用已安装版本的导出与类型确认示例，并按业务接入数据、回调和运行时。

```tsx
import { MessageCircle } from "lucide-react";
import { FloatButton } from "@xizhidev/design";

export function Example({ openHelp }: { openHelp: () => void }) {
  return (
    <FloatButton draggable aria-label="打开帮助" onClick={openHelp}>
      <MessageCircle aria-hidden="true" />
    </FloatButton>
  );
}
```

[Storybook · ui-float-button](http://localhost:6007/?path=/docs/ui-float-button--docs)
