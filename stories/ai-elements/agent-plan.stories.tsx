import { WorkConversationExample } from "./support/work-conversation-example.js";
import { StreamPreview } from "./support/stream-preview.js";
import type { Meta, StoryObj } from "@storybook/react";
import { AgentPlan } from "../../src/ai-elements/index.js";

function Example() {
  return (
    <StreamPreview steps={3}>
      {(step, playing) => (
        <AgentPlan title="整理项目资料" steps={["查找资料","提取要点","生成摘要"]} activeIndex={step} />
      )}
    </StreamPreview>
  );
}
export default {
  id: "ai-agent-plan",
  title: "AI Element/AgentPlan",
  component: AgentPlan,
  tags: ["autodocs", "!dev"],
} satisfies Meta;

export const Preview: StoryObj = { name: "交互预览", render: Example };

export const WorkExample: StoryObj = {
  name: "Work 对话示例",
  render: () => (
    <WorkConversationExample scenario="agent-plan">
      <Example />
    </WorkConversationExample>
  ),
};
