import { WorkConversationExample } from "./support/work-conversation-example.js";
import type { Meta, StoryObj } from "@storybook/react";
import { AssistantRuntimeProvider, MessagePrimitive, ThreadPrimitive, useLocalRuntime } from "@assistant-ui/react";
import { MarkdownText } from "../../src/ai-elements/index.js";

const adapter = {
  async run() {
    return { content: [{ type: "text" as const, text: "已收到消息。\n\n- 可以继续补充信息。" }] };
  },
};

function Response() {
  return <MessagePrimitive.Parts components={{ Text: MarkdownText }} />;
}

function Example() {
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

export default {
  id: "ai-markdown-text",
  title: "AI Element/MarkdownText",
  component: MarkdownText,
  tags: ["autodocs", "!dev"],
} satisfies Meta;

export const Preview: StoryObj = { name: "交互预览", render: Example };

export const WorkExample: StoryObj = {
  name: "Work 对话示例",
  render: () => (
    <WorkConversationExample scenario="markdown-text">
      <Example />
    </WorkConversationExample>
  ),
};
