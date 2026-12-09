import { waitFor, within } from "@testing-library/react";
import { WorkConversationExample } from "./support/work-conversation-example.js";
import type { Meta, StoryObj } from '@storybook/react';
import { useEffect, useState } from 'react';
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

const lastMessage = "会话末尾仍可见";
const longDraft = Array.from({ length: 12 }, () => "继续整理会议记录").join("\n");
const longResponse = Array.from({ length: 12 }, (_, index) => `第 ${index + 1} 条会议记录`).concat(lastMessage).join("\n\n");

function Example({ work = false, sidebar = false, long = false }: { work?: boolean; sidebar?: boolean; long?: boolean } = {}) {
  const runtime = useLocalRuntime(adapter, {
    initialMessages: sidebar ? [] : [
      { role: 'user', content: '请总结会议。' },
      { role: 'assistant', content: long ? longResponse : '**会议结论**\n\n- 下周进行联调。\n- 会前整理待办事项。' },
    ],
  });
  useEffect(() => {
    if (long) runtime.thread.composer.setText(longDraft);
  }, [long, runtime]);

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

function WorkThreadExample() {
  const [long, setLong] = useState(false);
  return (
    <WorkConversationExample scenario="thread">
      <Example key={String(long)} work long={long} />
      <button
        type="button"
        className="justify-self-start rounded-md border border-border px-2 py-1 text-sm"
        onClick={() => setLong((value) => !value)}
      >
        {long ? "返回原始会话" : "试用多行草稿"}
      </button>
    </WorkConversationExample>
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
  render: WorkThreadExample,
};

function LongConversation() {
  const runtime = useLocalRuntime(adapter, {
    initialMessages: [
      { role: "user", content: "请总结会议。" },
      { role: "assistant", content: longResponse },
    ],
  });
  return (
    <AssistantRuntimeProvider runtime={runtime}>
      <Thread className="h-80 max-w-md" />
    </AssistantRuntimeProvider>
  );
}

export const LongComposerLayout: StoryObj = {
  name: "回归：长输入下会话末尾可见",
  tags: ["!dev", "test-only"],
  render: () => <LongConversation />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole<HTMLTextAreaElement>("textbox");
    const initialHeight = input.getBoundingClientRect().height;
    const setValue = Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, "value")?.set;
    setValue?.call(input, longDraft);
    input.dispatchEvent(new Event("input", { bubbles: true }));
    const tail = await canvas.findByText(lastMessage);
    await waitFor(() => {
      if (input.getBoundingClientRect().height <= initialHeight) {
        throw new Error("多行草稿应撑高输入框");
      }
      tail.scrollIntoView({ block: "end" });
      const { top, bottom, left, width } = tail.getBoundingClientRect();
      const hit = tail.ownerDocument.elementFromPoint(left + width / 2, (top + bottom) / 2);
      if (bottom > input.getBoundingClientRect().top || !tail.contains(hit)) {
        throw new Error("消息滚动到底部后，最后一条内容应可见且没有被输入区遮挡");
      }
    });
  },
};
