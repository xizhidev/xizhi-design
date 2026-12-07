import { WorkConversationExample } from "./support/work-conversation-example.js";
import { StreamPreview } from "./support/stream-preview.js";
import type { Meta, StoryObj } from "@storybook/react";
import { NumberTicker } from "../../src/ai-elements/index.js";

function Example() {
  return (
    <StreamPreview steps={6}>
      {(step, playing) => (
        <NumberTicker label="完成率" value={globalThis.Math.round(step * 92.5 / 6 * 10) / 10} suffix="%" decimals={1} />
      )}
    </StreamPreview>
  );
}
export default {
  id: "ai-number-ticker",
  title: "AI Element/NumberTicker",
  component: NumberTicker,
  tags: ["autodocs", "!dev"],
} satisfies Meta;

export const Preview: StoryObj = { name: "交互预览", render: Example };

export const WorkExample: StoryObj = {
  name: "Work 对话示例",
  render: () => (
    <WorkConversationExample scenario="number-ticker">
      <Example />
    </WorkConversationExample>
  ),
};
