# ButtonGroup · 按钮组

<!-- 由 bun scripts/generate-skill-component-reference.ts 生成。内容来源为 src/docs/components.ts。 -->

[返回组件索引](../components.md)

将相邻的相关操作组合在一起。

**关键 API**　通过 orientation 选择横向或纵向排列。

先在宿主加载 `@xizhidev/design/styles.css` 和所选主题。用已安装版本的导出与类型确认示例，并按业务接入数据、回调和运行时。

```tsx
import { ButtonGroup, Button } from "@xizhidev/design";

export function Example() {
  return (
    <ButtonGroup><Button variant="outline">复制</Button><Button variant="outline">粘贴</Button></ButtonGroup>
  );
}
```

[Storybook · ui-button-group](http://localhost:6007/?path=/docs/ui-button-group--docs)
