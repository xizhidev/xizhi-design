import { WorkConversationExample } from "./support/work-conversation-example.js";
import { StreamPreview } from "./support/stream-preview.js";
import type { Meta, StoryObj } from "@storybook/react";
import { MessageQueue } from "../../src/ai-elements/index.js";

function Example() {
  return (
    <StreamPreview steps={3}>
      {(step, playing, cycle) => (
        <MessageQueue running="整理会议纪要" queued={[{ id: '1', text: '提取关键结论' }, { id: '2', text: '检查引用来源' }, { id: '3', text: '生成待办清单' }].slice(0, step)} />
      )}
    </StreamPreview>
  );
}

export default {
  id: "ai-message-queue",
  title: "AI Element/MessageQueue",
  component: MessageQueue,
  tags: ["autodocs", "!dev"],
} satisfies Meta;

export const Preview: StoryObj = { name: "交互预览", render: Example };

export const WorkExample: StoryObj = {
  name: "Work 对话示例",
  render: () => (
    <WorkConversationExample scenario="message-queue">
      <Example />
    </WorkConversationExample>
  ),
};
