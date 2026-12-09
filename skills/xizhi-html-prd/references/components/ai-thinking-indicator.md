# AiThinkingIndicator · 思考指示

<!-- 由 bun scripts/generate-skill-component-reference.ts 生成。内容来源为 src/docs/components.ts。 -->

[返回组件索引](../components.md)

显示等待生成时的提示和耗时。

**关键 API**　通过示例中的属性传入展示数据。

先在宿主加载 `@xizhidev/design/styles.css` 和所选主题。用已安装版本的导出与类型确认示例，并按业务接入数据、回调和运行时。

```tsx
import { ThinkingIndicator } from "@xizhidev/design/ai-elements";

export function Example() {
  return (
    <ThinkingIndicator label="正在整理资料" elapsed="2 秒" />
  );
}
```

[Storybook · ai-thinking-indicator](http://localhost:6007/?path=/docs/ai-thinking-indicator--docs)
