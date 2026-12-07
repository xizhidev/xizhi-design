import { WorkConversationExample } from "./support/work-conversation-example.js";
import { StreamPreview } from "./support/stream-preview.js";
import type { Meta, StoryObj } from "@storybook/react";
import { JobProgress } from "../../src/ai-elements/index.js";

function Example() {
  return (
    <StreamPreview steps={4}>
      {(step, playing) => (
        <JobProgress label="正在整理资料" value={step * 25} />
      )}
    </StreamPreview>
  );
}
export default {
  id: "ai-job-progress",
  title: "AI Element/JobProgress",
  component: JobProgress,
  tags: ["autodocs", "!dev"],
} satisfies Meta;

export const Preview: StoryObj = { name: "交互预览", render: Example };

export const WorkExample: StoryObj = {
  name: "Work 对话示例",
  render: () => (
    <WorkConversationExample scenario="job-progress">
      <Example />
    </WorkConversationExample>
  ),
};
