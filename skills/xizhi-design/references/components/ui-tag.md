# Tag · 标签

<!-- 由 bun scripts/generate-skill-component-reference.ts 生成。内容来源为 src/docs/components.ts。 -->

[返回组件索引](../components.md)

展示分类、筛选条件和状态。

**关键 API**　支持 info、success、warning 和 error 状态变体。variant 还支持 subtle、outline、solid。提供 onRemove 可移除标签，removeLabel 用来标明具体移除哪一项。

先在宿主加载 `@xizhidev/design/styles.css` 和所选主题。用已安装版本的导出与类型确认示例，并按业务接入数据、回调和运行时。

```tsx
import { Tag } from "@xizhidev/design";

export function Example() {
  return <Tag variant="outline">组件文档</Tag>;
}
```

[Storybook · ui-tag](http://localhost:6007/?path=/docs/ui-tag--docs)
