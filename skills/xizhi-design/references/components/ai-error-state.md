# AiErrorState · 错误状态

<!-- 由 bun scripts/generate-skill-component-reference.ts 生成。内容来源为 src/docs/components.ts。 -->

[返回组件索引](../components.md)

展示会话错误和重试入口。

**关键 API**　通过示例中的属性传入展示数据。

先在宿主加载 `@xizhidev/design/styles.css` 和所选主题。用已安装版本的导出与类型确认示例，并按业务接入数据、回调和运行时。

```tsx
import { ErrorState } from "@xizhidev/design/ai-elements";

export function Example() {
  return (
    <ErrorState title="消息未发送" detail="连接已断开，请重试。" retrying={false} onRetry={() => window.alert("重试请求已发出")} retryLabel="重试" />
  );
}
```

[Storybook · ai-error-state](http://localhost:6007/?path=/docs/ai-error-state--docs)
