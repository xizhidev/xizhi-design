# AiChart · 图表

<!-- 由 bun scripts/generate-skill-component-reference.ts 生成。内容来源为 src/docs/components.ts。 -->

[返回组件索引](../components.md)

用趋势图呈现指标变化。

**关键 API**　通过示例中的属性传入展示数据。

先在宿主加载 `@xizhidev/design/styles.css` 和所选主题。用已安装版本的导出与类型确认示例，并按业务接入数据、回调和运行时。

```tsx
import { Chart } from "@xizhidev/design/ai-elements";

export function Example() {
  return (
    <Chart label="资料浏览" value="120" visibleCount={6} points={[32, 56, 50, 72, 91, 120]} />
  );
}
```

[Storybook · ai-chart](http://localhost:6007/?path=/docs/ai-chart--docs)
