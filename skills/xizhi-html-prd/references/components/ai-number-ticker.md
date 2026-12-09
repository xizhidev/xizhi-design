# AiNumberTicker · 数字指标

<!-- 由 bun scripts/generate-skill-component-reference.ts 生成。内容来源为 src/docs/components.ts。 -->

[返回组件索引](../components.md)

展示数字、单位和小数精度。

**关键 API**　通过示例中的属性传入展示数据。

先在宿主加载 `@xizhidev/design/styles.css` 和所选主题。用已安装版本的导出与类型确认示例，并按业务接入数据、回调和运行时。

```tsx
import { NumberTicker } from "@xizhidev/design/ai-elements";

export function Example() {
  return (
    <NumberTicker label="完成率" value={92.5} suffix="%" decimals={1} />
  );
}
```

[Storybook · ai-number-ticker](http://localhost:6007/?path=/docs/ai-number-ticker--docs)
