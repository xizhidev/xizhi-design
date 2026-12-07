import { WorkAssistant, WorkConversationExample } from "./support/work-conversation-example.js";
import type { Meta, StoryObj } from "@storybook/react";
import { AssistantRuntimeProvider, MessagePrimitive, ThreadPrimitive, useLocalRuntime } from "@assistant-ui/react";
import { Composer, MarkdownText, Thread } from "../../src/ai-elements/index.js";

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

function Response() {
  return <MessagePrimitive.Parts components={{ Text: MarkdownText }} />;
}

function Example() {
  const runtime = useLocalRuntime(adapter, {});
  return (
    <AssistantRuntimeProvider runtime={runtime}>
      <div className="grid w-full max-w-md gap-3">
        <Composer placeholder="想问点什么？" />
      <ThreadPrimitive.Messages components={{ Message: Response }} />
      </div>
    </AssistantRuntimeProvider>
  );
}

function WorkResponse() {
  return (
    <MessagePrimitive.Root data-role="assistant">
      <WorkAssistant />
      <Response />
    </MessagePrimitive.Root>
  );
}

function WorkComposerExample() {
  const runtime = useLocalRuntime(adapter, {});
  return (
    <AssistantRuntimeProvider runtime={runtime}>
      <Thread
        className="h-80"
        assistantMessage={WorkResponse}
        empty={<WorkAssistant />}
        composer={<Composer placeholder="描述你的任务，例如整理会议纪要" />}
      />
    </AssistantRuntimeProvider>
  );
}

export default {
  id: "ai-composer",
  title: "AI Element/Composer",
  component: Composer,
  tags: ["autodocs", "!dev"],
} satisfies Meta;

export const Preview: StoryObj = { name: "交互预览", render: Example };

export const WorkExample: StoryObj = {
  name: "Work 对话示例",
  render: () => (
    <WorkConversationExample scenario="composer">
      <WorkComposerExample />
    </WorkConversationExample>
  ),
};
