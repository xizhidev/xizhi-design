import { StreamPreview } from "./support/stream-preview.js";
import { WorkConversationExample } from "./support/work-conversation-example.js";
import type { Meta, StoryObj } from "@storybook/react";
import { Reasoning, ReasoningTrigger, ReasoningContent, ReasoningText } from "../../src/ai-elements/index.js";

function Example() {
  const passages = ["先检查输入。", "再比较可用方案。", "最后汇总适用条件和取舍。"];
  return <StreamPreview steps={passages.length}>{(step) => (
    <Reasoning variant="ghost" defaultOpen>
      <ReasoningTrigger label="查看推理" />
      <ReasoningContent>
        <ReasoningText>{passages.slice(0, step).join("")}</ReasoningText>
      </ReasoningContent>
    </Reasoning>
  )}</StreamPreview>;
}
export default {
  id: "ai-reasoning",
  title: "AI Element/Reasoning",
  component: Reasoning,
  tags: ["autodocs", "!dev"],
} satisfies Meta;

export const Preview: StoryObj = { name: "交互预览", render: Example };

export const WorkExample: StoryObj = {
  name: "Work 对话示例",
  render: () => (
    <WorkConversationExample scenario="reasoning">
      <Example />
    </WorkConversationExample>
  ),
};
