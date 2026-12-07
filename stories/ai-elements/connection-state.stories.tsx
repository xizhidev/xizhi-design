import { WorkConversationExample } from "./support/work-conversation-example.js";
import { StreamPreview } from "./support/stream-preview.js";
import type { Meta, StoryObj } from "@storybook/react";
import { ConnectionState } from "../../src/ai-elements/index.js";

function Example() {
  return (
    <StreamPreview steps={3}>
      {(step, playing) => (
        <ConnectionState phase={step === 0 ? "dropped" : playing ? "reconnecting" : "resumed"} attempt={step} resumedTokens={24} />
      )}
    </StreamPreview>
  );
}
export default {
  id: "ai-connection-state",
  title: "AI Element/ConnectionState",
  component: ConnectionState,
  tags: ["autodocs", "!dev"],
} satisfies Meta;

export const Preview: StoryObj = { name: "交互预览", render: Example };

export const WorkExample: StoryObj = {
  name: "Work 对话示例",
  render: () => (
    <WorkConversationExample scenario="connection-state">
      <Example />
    </WorkConversationExample>
  ),
};
