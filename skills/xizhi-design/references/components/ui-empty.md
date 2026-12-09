# Empty · 空状态

<!-- 由 bun scripts/generate-skill-component-reference.ts 生成。内容来源为 src/docs/components.ts。 -->

[返回组件索引](../components.md)

说明列表为空时如何开始。

**关键 API**　通过 EmptyTitle 和 EmptyDescription 提示下一步。

先在宿主加载 `@xizhidev/design/styles.css` 和所选主题。用已安装版本的导出与类型确认示例，并按业务接入数据、回调和运行时。

```tsx
import { Empty, EmptyHeader, EmptyTitle, EmptyDescription, EmptyContent, Button } from "@xizhidev/design";

export function Example() {
  return (
    <Empty><EmptyHeader><EmptyTitle>暂无项目</EmptyTitle><EmptyDescription>新建项目后即可开始协作。</EmptyDescription></EmptyHeader><EmptyContent><Button>新建项目</Button></EmptyContent></Empty>
  );
}
```

[Storybook · ui-empty](http://localhost:6007/?path=/docs/ui-empty--docs)
