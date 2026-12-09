# AiMath · 数学公式

<!-- 由 bun scripts/generate-skill-component-reference.ts 生成。内容来源为 src/docs/components.ts。 -->

[返回组件索引](../components.md)

在回复中展示数学表达式。

**关键 API**　通过示例中的属性传入展示数据。

先在宿主加载 `@xizhidev/design/styles.css` 和所选主题。用已安装版本的导出与类型确认示例，并按业务接入数据、回调和运行时。

```tsx
import { Math } from "@xizhidev/design/ai-elements";

export function Example() {
  return (
    <Math formula="a² + b² = c²" />
  );
}
```

[Storybook · ai-math](http://localhost:6007/?path=/docs/ai-math--docs)
