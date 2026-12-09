# Badge · 徽标

<!-- 由 bun scripts/generate-skill-component-reference.ts 生成。内容来源为 src/docs/components.ts。 -->

[返回组件索引](../components.md)

展示状态圆点、未读数量或自定义标签。

**关键 API**　variant 为 dot 时显示圆点。count 接受数字或已格式化的文字，例如 99+。文本可用 subtle 显示底色，或用 outline 显示边框。默认 plain 适合行内文字。装饰性圆点请配合可读的状态文字。

先在宿主加载 `@xizhidev/design/styles.css` 和所选主题。用已安装版本的导出与类型确认示例，并按业务接入数据、回调和运行时。

```tsx
import { Badge } from '@xizhidev/design';

export function Example() {
  return (
    <>
      <span><Badge variant="dot" aria-hidden="true" /> 有新动态</span>
      <Badge variant="count">3</Badge>
      <Badge variant="subtle">仅团队可见</Badge>
    </>
  );
}
```

[Storybook · ui-badge](http://localhost:6007/?path=/docs/ui-badge--docs)
