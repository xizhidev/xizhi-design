import { WorkConversationExample } from "./support/work-conversation-example.js";
import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { MessageBranches } from "../../src/ai-elements/index.js";

function Example() {
  const [index, setIndex] = useState(0);
  return (
    <MessageBranches variants={["第一版回复。", "第二版回复。"]} index={index} onIndexChange={setIndex} previousLabel="上一版" nextLabel="下一版" />
  );
}
export default {
  id: "ai-message-branches",
  title: "AI Element/MessageBranches",
  component: MessageBranches,
  tags: ["autodocs", "!dev"],
} satisfies Meta;

export const Preview: StoryObj = { name: "交互预览", render: Example };

export const WorkExample: StoryObj = {
  name: "Work 对话示例",
  render: () => (
    <WorkConversationExample scenario="message-branches">
      <Example />
    </WorkConversationExample>
  ),
};
