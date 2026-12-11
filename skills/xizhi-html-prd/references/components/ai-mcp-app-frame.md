# AiMcpAppFrame · MCP App 容器

<!-- 由 bun scripts/generate-skill-component-reference.ts 生成。内容来源为 src/docs/components.ts。 -->

[返回组件索引](../components.md)

独立挂载应用沙箱，在对话、侧栏或工作区内渲染 MCP App。

**关键 API**　sandboxUrl 和 sandboxDocument 接收宿主沙箱代理，appUrl 可为 HTTPS 页面创建双层 iframe。MCP 会话、资源读取和应用消息由宿主处理。

**组合结构**　披萨示例验证独立 iframe 的消息回传。
本地开发 Storybook 从 draw.io 与 Excalidraw 官方端点读取 UI 并显示示例工具结果。

先在宿主加载 `@xizhidev/design/styles.css` 和所选主题。用已安装版本的导出与类型确认示例，并按业务接入数据、回调和运行时。

```tsx
import { McpAppFrame } from "@xizhidev/design/ai-elements";

export function AppPanel({ sandboxUrl }: { sandboxUrl: string }) {
  return <McpAppFrame title="交互应用" sandboxUrl={sandboxUrl} height={460} />;
}
```

[Storybook · ai-mcp-app-frame](http://localhost:6007/?path=/docs/ai-mcp-app-frame--docs)
