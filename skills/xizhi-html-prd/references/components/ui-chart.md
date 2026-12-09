# ChartContainer · 图表容器

<!-- 由 bun scripts/generate-skill-component-reference.ts 生成。内容来源为 src/docs/components.ts。 -->

[返回组件索引](../components.md)

为图表提供语义色和响应式容器。

**关键 API**　config 定义系列标签和颜色，图表元素从 recharts 导入。

先在宿主加载 `@xizhidev/design/styles.css` 和所选主题。用已安装版本的导出与类型确认示例，并按业务接入数据、回调和运行时。

```tsx
import { ChartContainer } from "@xizhidev/design";
import { Bar, BarChart } from "recharts";

export function Example() {
  return (
    <ChartContainer config={{ visits: { label: "访问量", color: "var(--chart-1)" } }} className="h-40 w-64"><BarChart data={[{ visits: 4 }, { visits: 7 }, { visits: 5 }]}><Bar dataKey="visits" fill="var(--color-visits)" radius={4} /></BarChart></ChartContainer>
  );
}
```

[Storybook · ui-chart](http://localhost:6007/?path=/docs/ui-chart--docs)
