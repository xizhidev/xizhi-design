import { WorkConversationExample } from "./support/work-conversation-example.js";
import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { MessageActions } from "../../src/ai-elements/index.js";

function Example() {
  const [copied, setCopied] = useState(false);
  const [reaction, setReaction] = useState<"up" | "down" | null>(null);
  return (
    <MessageActions copied={copied} onCopy={() => setCopied(true)} onReactionChange={setReaction} reaction={reaction} copyLabel="复制回复" copiedLabel="已复制" helpfulLabel="有帮助" unhelpfulLabel="没有帮助" />
  );
}
export default {
  id: "ai-message-actions",
  title: "AI Element/MessageActions",
  component: MessageActions,
  tags: ["autodocs", "!dev"],
} satisfies Meta;

export const Preview: StoryObj = { name: "交互预览", render: Example };

export const WorkExample: StoryObj = {
  name: "Work 对话示例",
  render: () => (
    <WorkConversationExample scenario="message-actions">
      <Example />
    </WorkConversationExample>
  ),
};
