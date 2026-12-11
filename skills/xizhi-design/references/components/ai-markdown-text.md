# AiMarkdownText · 富文本渲染

<!-- 由 bun scripts/generate-skill-component-reference.ts 生成。内容来源为 src/docs/components.ts。 -->

[返回组件索引](../components.md)

在消息文本插槽中渲染列表、链接和代码。

**关键 API**　默认从会话运行时读取内容和状态，也可直接传入 text 与 status。闭合块缓存解析结果，流式尾块使用宽松解析。代码高亮、Mermaid 和公式在闭合后加载。onHeightChange 上报高度，virtualize 可跳过已结束消息的屏外布局。HTML 预览与发布回调使用清洗后的内容。transformLinkHref 在安全净化前改写 Markdown 链接，可将业务协议映射到应用路径。返回 undefined 移除链接地址。

先在宿主加载 `@xizhidev/design/styles.css` 和所选主题。用已安装版本的导出与类型确认示例，并按业务接入数据、回调和运行时。

```tsx
import { AssistantRuntimeProvider, MessagePrimitive, ThreadPrimitive, useLocalRuntime } from "@assistant-ui/react";
import { MarkdownText } from "@xizhidev/design/ai-elements";

const adapter = {
  async run() {
    return { content: [{ type: "text" as const, text: "已收到消息。\n\n- 可以继续补充信息。" }] };
  },
};

function Response() {
  return <MessagePrimitive.Parts components={{ Text: MarkdownText }} />;
}

export function Example() {
  const runtime = useLocalRuntime(adapter, {
    initialMessages: [{ role: "assistant", content: "**已完成**\n\n- 整理会议纪要\n- 提取待办事项" }],
  });
  return (
    <AssistantRuntimeProvider runtime={runtime}>
      <div className="grid w-full max-w-md gap-3">
        <ThreadPrimitive.Messages components={{ Message: Response }} />
      </div>
    </AssistantRuntimeProvider>
  );
}
```

[Storybook · ai-markdown-text](http://localhost:6007/?path=/docs/ai-markdown-text--docs)
