# Input · 输入框

<!-- 由 bun scripts/generate-skill-component-reference.ts 生成。内容来源为 src/docs/components.ts。 -->

[返回组件索引](../components.md)

输入单行文本。

**关键 API**　接受原生 input 属性。聚焦时只改变边框颜色。校验失败时设置 aria-invalid，聚焦仍使用错误色描边。搜索用 type="search"，带图标时组合 InputGroup、InputGroupAddon 和 InputGroupInput，渐变描边设在 InputGroup 的 variant 上。用标签或 aria-label 提供可访问名称。

先在宿主加载 `@xizhidev/design/styles.css` 和所选主题。用已安装版本的导出与类型确认示例，并按业务接入数据、回调和运行时。

```tsx
import { Input } from '@xizhidev/design';

export function Example() {
  return <Input aria-label="名称" placeholder="请输入名称" />;
}
```

[Storybook · ui-input](http://localhost:6007/?path=/docs/ui-input--docs)
