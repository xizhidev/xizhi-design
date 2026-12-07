import { WorkConversationExample } from "./support/work-conversation-example.js";
import { useState } from "react";
import { StreamPreview } from "./support/stream-preview.js";
import type { Meta, StoryObj } from "@storybook/react";
import { RecommendationCard } from "../../src/ai-elements/index.js";

function RecommendationExample({ step, playing }: { step: number; playing: boolean }) {
  const [accepted, setAccepted] = useState(false);
  return <RecommendationCard title="优先查看项目周报" reason={step >= 1 ? "周报汇总了最新里程碑和风险。" : undefined}
    actionLabel={playing ? undefined : "建议优先处理"} state={accepted ? "accepted" : "idle"} onAction={playing ? undefined : () => setAccepted(true)} />;
}

function Example() {
  return (
    <StreamPreview steps={3}>
      {(step, playing, cycle) => (
        <RecommendationExample step={step} playing={playing} />
      )}
    </StreamPreview>
  );
}

export default {
  id: "ai-recommendation-card",
  title: "AI Element/RecommendationCard",
  component: RecommendationCard,
  tags: ["autodocs", "!dev"],
} satisfies Meta;

export const Preview: StoryObj = { name: "交互预览", render: Example };

export const WorkExample: StoryObj = {
  name: "Work 对话示例",
  render: () => (
    <WorkConversationExample scenario="recommendation-card">
      <Example />
    </WorkConversationExample>
  ),
};
