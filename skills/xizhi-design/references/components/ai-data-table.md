# AiDataTable · 数据表格

<!-- 由 bun scripts/generate-skill-component-reference.ts 生成。内容来源为 src/docs/components.ts。 -->

[返回组件索引](../components.md)

呈现回复中的列和数据。

**关键 API**　通过示例中的属性传入展示数据。

先在宿主加载 `@xizhidev/design/styles.css` 和所选主题。用已安装版本的导出与类型确认示例，并按业务接入数据、回调和运行时。

```tsx
import { DataTable } from "@xizhidev/design/ai-elements";

export function Example() {
  return (
    <DataTable title="周报汇总" columns={["项目", "状态"]} rows={[["设计规范", "已完成"], ["交互验收", "进行中"]]} />
  );
}
```

[Storybook · ai-data-table](http://localhost:6007/?path=/docs/ai-data-table--docs)
