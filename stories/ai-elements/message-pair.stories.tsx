import { WorkConversationExample } from "./support/work-conversation-example.js";
import { StreamPreview } from "./support/stream-preview.js";
import type { Meta, StoryObj } from "@storybook/react";
import { MessagePair } from "../../src/ai-elements/index.js";

function Example({ hideUser = false }: { hideUser?: boolean } = {}) {
  return (
    <StreamPreview steps={14} interval={140}>
      {(step, playing, cycle) => (
        <MessagePair hideUser={hideUser} userMessage="如何验证组件库？" words={["先", "检查", "主题", "切换，", "再", "用", "键盘", "验证", "主要", "交互。"]} visibleWords={step} streaming={playing} />
      )}
    </StreamPreview>
  );
}

export default {
  id: "ai-message-pair",
  title: "AI Element/MessagePair",
  component: MessagePair,
  tags: ["autodocs", "!dev"],
} satisfies Meta;

export const Preview: StoryObj = { name: "交互预览", render: () => <Example /> };

export const WorkExample: StoryObj = {
  name: "Work 对话示例",
  render: () => (
    <WorkConversationExample scenario="message-pair">
      <Example hideUser />
    </WorkConversationExample>
  ),
};
