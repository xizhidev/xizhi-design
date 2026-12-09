# OverflowTitle · 溢出标题

<!-- 由 bun scripts/generate-skill-component-reference.ts 生成。内容来源为 src/docs/components.ts。 -->

[返回组件索引](../components.md)

为侧栏、列表和其他限宽容器展示单行标题，溢出时可悬停滚动。

**关键 API**　传入标题字符串并限制外层宽度。overflowStyle 支持省略号和边缘渐隐。SidebarMenuButton 内支持整行悬停和键盘聚焦。减少动态效果时保持静止。

先在宿主加载 `@xizhidev/design/styles.css` 和所选主题。用已安装版本的导出与类型确认示例，并按业务接入数据、回调和运行时。

```tsx
import { OverflowTitle } from '@xizhidev/design';

export function Example() {
  return <div style={{ width: 180 }}><OverflowTitle>整理项目更新与后续工作安排</OverflowTitle></div>;
}
```

[Storybook · ui-overflow-title](http://localhost:6007/?path=/docs/ui-overflow-title--docs)
