import { WorkConversationExample } from "./support/work-conversation-example.js";
import type { Meta, StoryObj } from "@storybook/react";
import { DirectiveText } from "../../src/ai-elements/index.js";

function Example() {
  return (
    <DirectiveText text="请 @agent /summary 整理本次会议。" />
  );
}
export default {
  id: "ai-directive-text",
  title: "AI Element/DirectiveText",
  component: DirectiveText,
  tags: ["autodocs", "!dev"],
} satisfies Meta;

export const Preview: StoryObj = { name: "交互预览", render: Example };

export const WorkExample: StoryObj = {
  name: "Work 对话示例",
  render: () => (
    <WorkConversationExample scenario="directive-text">
      <Example />
    </WorkConversationExample>
  ),
};
