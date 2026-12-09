# ColorPicker · 颜色选择器

<!-- 由 bun scripts/generate-skill-component-reference.ts 生成。内容来源为 src/docs/components.ts。 -->

[返回组件索引](../components.md)

从色板、十六进制输入或屏幕取色选择颜色。

**关键 API**　value 和 onValueChange 用于受控模式，defaultValue 设置初始颜色。屏幕取色需要浏览器支持，色板和输入仍可使用。可用 showEyeDropper={false} 隐藏独立的屏幕取色按钮。

先在宿主加载 `@xizhidev/design/styles.css` 和所选主题。用已安装版本的导出与类型确认示例，并按业务接入数据、回调和运行时。

```tsx
import { ColorPicker } from "@xizhidev/design";

export function Example() {
  return <ColorPicker label="品牌色" defaultValue="#2563eb" />;
}
```

[Storybook · ui-color-picker](http://localhost:6007/?path=/docs/ui-color-picker--docs)
