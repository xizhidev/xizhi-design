# StackedBarChart · 堆叠柱状图

<!-- 由 bun scripts/generate-skill-component-reference.ts 生成。内容来源为 src/docs/components.ts。 -->

[返回组件索引](../components.md)

可直接在业务页面中使用的堆叠柱状图。

**关键 API**　data 接收 label 和 value；组合图或堆叠柱状图通过 secondary 提供第二组值。height 设置绘图区高度。

先在宿主加载 `@xizhidev/design/styles.css` 和所选主题。用已安装版本的导出与类型确认示例，并按业务接入数据、回调和运行时。

```tsx
import { StackedBarChart } from '@xizhidev/design';

export function Example() {
  return <StackedBarChart title="堆叠柱状图" data={[{ label: "周一", value: 32, secondary: 12 }, { label: "周二", value: 51, secondary: 21 }, { label: "周三", value: 43, secondary: 28 }, { label: "周四", value: 64, secondary: 26 }]} />;
}
```

[Storybook · ui-chart-stacked](http://localhost:6007/?path=/docs/ui-chart-stacked--docs)
