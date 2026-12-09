# Alert · 提示

<!-- 由 bun scripts/generate-skill-component-reference.ts 生成。内容来源为 src/docs/components.ts。 -->

[返回组件索引](../components.md)

在内容区域显示状态或错误信息。

**关键 API**　variant 可选 default（普通提示）、success（成功）、warning（警告）、info（信息）和 destructive（错误）。AlertTitle 和 AlertDescription 提供标题和正文。

先在宿主加载 `@xizhidev/design/styles.css` 和所选主题。用已安装版本的导出与类型确认示例，并按业务接入数据、回调和运行时。

```tsx
import { Alert, AlertTitle, AlertDescription } from '@xizhidev/design';

export function Example() {
  return (
    <Alert>
      <AlertTitle>设置已保存</AlertTitle>
      <AlertDescription>更改将在下次运行时生效。</AlertDescription>
    </Alert>
  );
}
```

[Storybook · ui-alert](http://localhost:6007/?path=/docs/ui-alert--docs)
