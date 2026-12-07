import { WorkConversationExample } from "./support/work-conversation-example.js";
import { StreamPreview } from "./support/stream-preview.js";
import type { Meta, StoryObj } from "@storybook/react";
import { ThinkingIndicator } from "../../src/ai-elements/index.js";

function Example() {
  return (
    <StreamPreview steps={5}>
      {(step, playing) => (
        <ThinkingIndicator label={step < 3 ? "正在查找资料" : "正在整理结论"} elapsed={`${step} 秒`} />
      )}
    </StreamPreview>
  );
}
export default {
  id: "ai-thinking-indicator",
  title: "AI Element/ThinkingIndicator",
  component: ThinkingIndicator,
  tags: ["autodocs", "!dev"],
} satisfies Meta;

export const Preview: StoryObj = { name: "交互预览", render: Example };

export const WorkExample: StoryObj = {
  name: "Work 对话示例",
  render: () => (
    <WorkConversationExample scenario="thinking-indicator">
      <Example />
    </WorkConversationExample>
  ),
};
