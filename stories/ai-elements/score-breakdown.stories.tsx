import { WorkConversationExample } from "./support/work-conversation-example.js";
import { StreamPreview } from "./support/stream-preview.js";
import type { Meta, StoryObj } from "@storybook/react";
import { ScoreBreakdown } from "../../src/ai-elements/index.js";

function Example() {
  return (
    <StreamPreview steps={3}>
      {(step, playing, cycle) => (
        <ScoreBreakdown title="质量评估" total={Math.round(step * 86 / 3)} items={[{ label: '清晰度', score: 30, weight: 35 }, { label: '完整度', score: 36, weight: 40 }, { label: '可操作性', score: 20, weight: 25 }]} visibleCount={step} />
      )}
    </StreamPreview>
  );
}

export default {
  id: "ai-score-breakdown",
  title: "AI Element/ScoreBreakdown",
  component: ScoreBreakdown,
  tags: ["autodocs", "!dev"],
} satisfies Meta;

export const Preview: StoryObj = { name: "交互预览", render: Example };

export const WorkExample: StoryObj = {
  name: "Work 对话示例",
  render: () => (
    <WorkConversationExample scenario="score-breakdown">
      <Example />
    </WorkConversationExample>
  ),
};
