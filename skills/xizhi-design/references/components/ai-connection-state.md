# AiConnectionState · 连接状态

<!-- 由 bun scripts/generate-skill-component-reference.ts 生成。内容来源为 src/docs/components.ts。 -->

[返回组件索引](../components.md)

显示会话断开、重连与恢复。

**关键 API**　通过示例中的属性传入展示数据。

先在宿主加载 `@xizhidev/design/styles.css` 和所选主题。用已安装版本的导出与类型确认示例，并按业务接入数据、回调和运行时。

```tsx
import { ConnectionState } from "@xizhidev/design/ai-elements";

export function Example() {
  return (
    <ConnectionState phase="reconnecting" attempt={2} reconnectingLabel="正在重新连接" />
  );
}
```

[Storybook · ai-connection-state](http://localhost:6007/?path=/docs/ai-connection-state--docs)
