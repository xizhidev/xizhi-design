# AiDaySeparator · 日期分隔

<!-- 由 bun scripts/generate-skill-component-reference.ts 生成。内容来源为 src/docs/components.ts。 -->

[返回组件索引](../components.md)

在消息列表中标注日期边界。

**关键 API**　day 设置日期标签，messages 可按日期分组展示消息。align 支持 left、center、right，默认 center。showLine 控制分割线，默认 true。两种渲染方式均支持这些布局参数。

先在宿主加载 `@xizhidev/design/styles.css` 和所选主题。用已安装版本的导出与类型确认示例，并按业务接入数据、回调和运行时。

```tsx
import { DaySeparator } from "@xizhidev/design/ai-elements";

export function Example() {
  return (
    <DaySeparator day="今天" align="left" showLine={false} />
  );
}
```

[Storybook · ai-day-separator](http://localhost:6007/?path=/docs/ai-day-separator--docs)
