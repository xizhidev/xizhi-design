# Item · 列表项

<!-- 由 bun scripts/generate-skill-component-reference.ts 生成。内容来源为 src/docs/components.ts。 -->

[返回组件索引](../components.md)

组合列表项的标题、描述、媒体和操作。

**关键 API**　使用 ItemContent 包含标题和描述。可将操作放入 ItemActions。

先在宿主加载 `@xizhidev/design/styles.css` 和所选主题。用已安装版本的导出与类型确认示例，并按业务接入数据、回调和运行时。

```tsx
import { Item, ItemContent, ItemTitle, ItemDescription } from "@xizhidev/design";

export function Example() {
  return (
    <Item variant="outline"><ItemContent><ItemTitle>设计规范</ItemTitle><ItemDescription>查看项目的视觉规范。</ItemDescription></ItemContent></Item>
  );
}
```

[Storybook · ui-item](http://localhost:6007/?path=/docs/ui-item--docs)
