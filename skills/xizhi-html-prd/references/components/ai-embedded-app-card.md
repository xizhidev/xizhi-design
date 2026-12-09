# AiEmbeddedAppCard · MCP App 对话卡片

<!-- 由 bun scripts/generate-skill-component-reference.ts 生成。内容来源为 src/docs/components.ts。 -->

[返回组件索引](../components.md)

在助手回复里展示宿主已经渲染的交互界面，例如选择器或表单。

**关键 API**　children 接收宿主渲染的内容。loading 显示加载状态，error 显示失败原因，fallback 提供原始工具结果。fullscreen 默认开启。MCP 资源加载、沙箱通信和会话草稿由宿主处理。

先在宿主加载 `@xizhidev/design/styles.css` 和所选主题。用已安装版本的导出与类型确认示例，并按业务接入数据、回调和运行时。

```tsx
import { EmbeddedAppCard } from '@xizhidev/design/ai-elements';

export function Example() {
  return <EmbeddedAppCard heading="交互预览"><button type="button">确认选择</button></EmbeddedAppCard>;
}
```

[Storybook · ai-embedded-app-card](http://localhost:6007/?path=/docs/ai-embedded-app-card--docs)
