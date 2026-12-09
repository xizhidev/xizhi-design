# Kbd · 键盘按键

<!-- 由 bun scripts/generate-skill-component-reference.ts 生成。内容来源为 src/docs/components.ts。 -->

[返回组件索引](../components.md)

按键提示使用统一的视觉表达。

**关键 API**　通过 KbdGroup 组合多个 Kbd。

先在宿主加载 `@xizhidev/design/styles.css` 和所选主题。用已安装版本的导出与类型确认示例，并按业务接入数据、回调和运行时。

```tsx
import { KbdGroup, Kbd } from "@xizhidev/design";

export function Example() {
  return (
    <KbdGroup><Kbd>Ctrl</Kbd><Kbd>K</Kbd></KbdGroup>
  );
}
```

[Storybook · ui-kbd](http://localhost:6007/?path=/docs/ui-kbd--docs)
