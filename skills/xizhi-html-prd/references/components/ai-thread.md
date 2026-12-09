# AiThread · 对话线程

<!-- 由 bun scripts/generate-skill-component-reference.ts 生成。内容来源为 src/docs/components.ts。 -->

[返回组件索引](../components.md)

为聊天页或嵌入式侧栏提供一块会话区域，包含消息列表、滚动区域和输入框。

**关键 API**　放在 AssistantRuntimeProvider 内，由宿主管理会话状态、消息发送和流式返回。支持替换 userMessage、assistantMessage、empty 和 composer。header 放标题栏，beforeMessages 和 afterMessages 放历史加载、提醒或审批，beforeComposer 放队列，footer 放输入框下方说明。viewportProps 可传滚动锚点和引用，contentClassName 控制内容宽度，showScrollToBottom 可启用回到底部按钮。

先在宿主加载 `@xizhidev/design/styles.css` 和所选主题。用已安装版本的导出与类型确认示例，并按业务接入数据、回调和运行时。

```tsx
import { AssistantRuntimeProvider, useLocalRuntime } from '@assistant-ui/react';
import { Thread } from '@xizhidev/design/ai-elements';

const adapter = {
  async run() {
    return { content: [{ type: 'text' as const, text: '我会继续整理待办事项。' }] };
  },
};

export function Example() {
  const runtime = useLocalRuntime(adapter, {
    initialMessages: [
      { role: 'user', content: '请总结会议。' },
      { role: 'assistant', content: '**会议结论**\n\n- 下周进行联调。\n- 会前整理待办事项。' },
    ],
  });
  return (
    <AssistantRuntimeProvider runtime={runtime}>
      <Thread className="h-96 w-full max-w-lg" />
    </AssistantRuntimeProvider>
  );
}
```

[Storybook · ai-thread](http://localhost:6007/?path=/docs/ai-thread--docs)
