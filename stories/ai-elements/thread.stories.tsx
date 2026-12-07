import { WorkAssistant, WorkConversationExample } from "./support/work-conversation-example.js";
import type { Meta, StoryObj } from '@storybook/react';
import { AssistantRuntimeProvider, MessagePrimitive, useLocalRuntime } from '@assistant-ui/react';
import { MarkdownText, Thread } from '../../src/ai-elements/index.js';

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
      <WorkAssistant />
      <MessagePrimitive.Parts components={{ Text: MarkdownText }} />
    </MessagePrimitive.Root>
  );
}

function Example({ work = false }: { work?: boolean } = {}) {
  const runtime = useLocalRuntime(adapter, {
    initialMessages: [
      { role: 'user', content: '请总结会议。' },
      { role: 'assistant', content: '**会议结论**\n\n- 下周进行联调。\n- 会前整理待办事项。' },
    ],
  });
  return (
    <AssistantRuntimeProvider runtime={runtime}>
      <Thread className={work ? "h-96 w-full" : "h-96 w-full max-w-lg"} assistantMessage={work ? WorkResponse : undefined} />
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

export const WorkExample: StoryObj = {
  name: "Work 对话示例",
  render: () => (
    <WorkConversationExample scenario="thread">
      <Example work />
    </WorkConversationExample>
  ),
};
