# Table · 表格

<!-- 由 bun scripts/generate-skill-component-reference.ts 生成。内容来源为 src/docs/components.ts。 -->

[返回组件索引](../components.md)

按行和列组织结构化数据。

**关键 API**　variant 可选 bordered 或 borderless，默认无外边框，两种样式均保留行分隔线。用 TableHead 声明列标题。

先在宿主加载 `@xizhidev/design/styles.css` 和所选主题。用已安装版本的导出与类型确认示例，并按业务接入数据、回调和运行时。

```tsx
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@xizhidev/design";

export function Example() {
  return (
    <Table variant="bordered"><TableHeader><TableRow><TableHead>项目</TableHead><TableHead>状态</TableHead></TableRow></TableHeader><TableBody><TableRow><TableCell>设计规范</TableCell><TableCell>已完成</TableCell></TableRow></TableBody></Table>
  );
}
```

[Storybook · ui-table](http://localhost:6007/?path=/docs/ui-table--docs)
