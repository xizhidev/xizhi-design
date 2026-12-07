import { WorkConversationExample } from "./support/work-conversation-example.js";
import { StreamPreview } from "./support/stream-preview.js";
import type { Meta, StoryObj } from "@storybook/react";
import { ErrorState } from "../../src/ai-elements/index.js";

function Example() {
  return (
    <StreamPreview steps={3}>
      {(step, playing) => (
        <ErrorState title="消息未发送" detail="请求超时，请稍后重试。" retrying={playing} onRetry={() => {}} />
      )}
    </StreamPreview>
  );
}
export default {
  id: "ai-error-state",
  title: "AI Element/ErrorState",
  component: ErrorState,
  tags: ["autodocs", "!dev"],
} satisfies Meta;

export const Preview: StoryObj = { name: "交互预览", render: Example };

export const WorkExample: StoryObj = {
  name: "Work 对话示例",
  render: () => (
    <WorkConversationExample scenario="error-state">
      <Example />
    </WorkConversationExample>
  ),
};
