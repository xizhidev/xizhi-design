import { WorkConversationExample } from "./support/work-conversation-example.js";
import { StreamPreview } from "./support/stream-preview.js";
import type { Meta, StoryObj } from "@storybook/react";
import { Diagram } from "../../src/ai-elements/index.js";

function Example() {
  return (
    <StreamPreview steps={3}>
      {(step, playing, cycle) => (
        <Diagram title="资料整理流程" source={['收集资料', '提取要点', '生成摘要'].slice(0, step + 1).join(' → ')} />
      )}
    </StreamPreview>
  );
}

export default {
  id: "ai-diagram",
  title: "AI Element/Diagram",
  component: Diagram,
  tags: ["autodocs", "!dev"],
} satisfies Meta;

export const Preview: StoryObj = { name: "交互预览", render: Example };

export const WorkExample: StoryObj = {
  name: "Work 对话示例",
  render: () => (
    <WorkConversationExample scenario="diagram">
      <Example />
    </WorkConversationExample>
  ),
};
