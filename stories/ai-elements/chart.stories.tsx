import { WorkConversationExample } from "./support/work-conversation-example.js";
import { StreamPreview } from "./support/stream-preview.js";
import type { Meta, StoryObj } from "@storybook/react";
import { Chart } from "../../src/ai-elements/index.js";

function Example() {
  return (
    <StreamPreview steps={6}>
      {(step, playing) => (
        <Chart label="资料浏览" value={String([0,32,56,50,72,91,120][step])} points={[32,56,50,72,91,120]} visibleCount={step} />
      )}
    </StreamPreview>
  );
}
export default {
  id: "ai-chart",
  title: "AI Element/Chart",
  component: Chart,
  tags: ["autodocs", "!dev"],
} satisfies Meta;

export const Preview: StoryObj = { name: "交互预览", render: Example };

export const WorkExample: StoryObj = {
  name: "Work 对话示例",
  render: () => (
    <WorkConversationExample scenario="chart">
      <Example />
    </WorkConversationExample>
  ),
};
