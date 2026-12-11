# AiEmbeddedCard · 通用嵌入卡片

<!-- 由 bun scripts/generate-skill-component-reference.ts 生成。内容来源为 src/docs/components.ts。 -->

[返回组件索引](../components.md)

在对话里展示表单、数据面板、网页、地图或 MCP App。卡片提供统一的标题、状态和全屏交互。

**关键 API**　children 接收 React 内容。heading 设置标题，loading、statusText 和 error 由宿主提供。fullscreen 控制卡片上的全屏入口。

先在宿主加载 `@xizhidev/design/styles.css` 和所选主题。用已安装版本的导出与类型确认示例，并按业务接入数据、回调和运行时。

```tsx
import { EmbeddedCard, McpAppFrame } from "@xizhidev/design/ai-elements";

export function ProjectFilter() {
  return (
    <EmbeddedCard heading="项目筛选">
      <label><input type="checkbox" defaultChecked />只显示我负责的项目</label>
    </EmbeddedCard>
  );
}

export function EmbeddedTool({ sandboxUrl }: { sandboxUrl: string }) {
  return (
    <EmbeddedCard heading="披萨选择器">
      <McpAppFrame title="披萨选择器沙箱" sandboxUrl={sandboxUrl} height={240} />
    </EmbeddedCard>
  );
}
```

[Storybook · ai-embedded-app-card](http://localhost:6007/?path=/docs/ai-embedded-app-card--docs)
