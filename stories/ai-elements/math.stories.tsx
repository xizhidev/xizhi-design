import { WorkConversationExample } from "./support/work-conversation-example.js";
import type { Meta, StoryObj } from "@storybook/react";
import { Math } from "../../src/ai-elements/index.js";

function Example() {
  return (
    <Math formula="a² + b² = c²" />
  );
}
export default {
  id: "ai-math",
  title: "AI Element/Math",
  component: Math,
  tags: ["autodocs", "!dev"],
} satisfies Meta;

export const Preview: StoryObj = { name: "交互预览", render: Example };

export const WorkExample: StoryObj = {
  name: "Work 对话示例",
  render: () => (
    <WorkConversationExample scenario="math">
      <Example />
    </WorkConversationExample>
  ),
};
