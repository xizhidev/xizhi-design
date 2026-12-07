import { WorkConversationExample } from "./support/work-conversation-example.js";
import type { Meta, StoryObj } from '@storybook/react';
import { AssistantRuntimeProvider, MessagePrimitive, ThreadPrimitive, useLocalRuntime } from '@assistant-ui/react';
import { Composer, MarkdownText, Thread } from '../../src/ai-elements/index.js';

const adapter = {
  async *run({ abortSignal }: { abortSignal: AbortSignal }) {
    let text = "";
    for (const part of ["已收到你的消息。", "\n\n- 正在整理会议纪要。", "\n- 已提取待办事项。"]) {
      await new Promise((resolve) => setTimeout(resolve, 320));
      if (abortSignal.aborted) return;
      text += part;
      yield { content: [{ type: "text" as const, text }] };
    }
  },
};

function WorkResponse() {
  return (
    <MessagePrimitive.Root data-role="assistant">
      <MessagePrimitive.Parts components={{ Text: MarkdownText }} />
    </MessagePrimitive.Root>
  );
}

function Example({ work = false, sidebar = false }: { work?: boolean; sidebar?: boolean } = {}) {
  const runtime = useLocalRuntime(adapter, {
    initialMessages: sidebar ? [] : [
      { role: 'user', content: '请总结会议。' },
      { role: 'assistant', content: '**会议结论**\n\n- 下周进行联调。\n- 会前整理待办事项。' },
    ],
  });
  return (
    <AssistantRuntimeProvider runtime={runtime}>
      <Thread
        className={sidebar ? "h-96 w-full max-w-sm rounded-xl border" : work ? "h-96 w-full" : "h-96 w-full max-w-lg"}
        assistantMessage={work ? WorkResponse : undefined}
        empty={sidebar ? <p className="py-6 text-center text-sm text-muted-foreground">输入问题，开始对话。</p> : undefined}
        header={sidebar ? <header className="shrink-0 border-b border-border px-4 py-2 text-sm font-medium">项目助手</header> : undefined}
        composer={sidebar ? <Composer placeholder="询问项目进度" showVoiceButton={false} /> : undefined}
        viewportProps={sidebar || work ? { turnAnchor: 'bottom', tabIndex: 0, 'aria-label': '会话消息' } : undefined}
        beforeComposer={work ? <ThreadPrimitive.If running>
          <p role="status" className="mb-2 text-xs text-muted-foreground">正在生成回复</p>
        </ThreadPrimitive.If> : undefined}
        showScrollToBottom={sidebar || work}
      />
    </AssistantRuntimeProvider>
  );
}

export default {
  id: 'ai-thread',
  title: 'AI Element/Thread',
  component: Thread,
  tags: ['autodocs', '!dev'],
} satisfies Meta<typeof Thread>;

export const Preview: StoryObj = { name: '会话预览', render: () => <Example /> };

export const SidebarConversation: StoryObj = { name: '侧栏会话', render: () => <Example sidebar /> };

export const WorkExample: StoryObj = {
  name: "Work 对话示例",
  render: () => (
    <WorkConversationExample scenario="thread">
      <Example work />
    </WorkConversationExample>
  ),
};
