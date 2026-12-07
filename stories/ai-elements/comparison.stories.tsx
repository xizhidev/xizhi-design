import { WorkConversationExample } from "./support/work-conversation-example.js";
import { StreamPreview } from "./support/stream-preview.js";
import type { Meta, StoryObj } from "@storybook/react";
import { Comparison } from "../../src/ai-elements/index.js";

function Example() {
  return (
    <StreamPreview steps={3}>
      {(step, playing, cycle) => (
        <Comparison title="方案对比" columns={['方案甲', '方案乙'].slice(0, Math.max(1, step))} rows={[{ label: '耗时', values: ['两天', '三天'] }, { label: '覆盖范围', values: ['主要流程', '全部流程'] }, { label: '优先级', values: ['优先', '可延后'] }].slice(0, step)} recommendedIndex={playing ? -1 : 0} reason={playing ? '' : '主要流程可更早交付。'} />
      )}
    </StreamPreview>
  );
}

export default {
  id: "ai-comparison",
  title: "AI Element/Comparison",
  component: Comparison,
  tags: ["autodocs", "!dev"],
} satisfies Meta;

export const Preview: StoryObj = { name: "交互预览", render: Example };

export const WorkExample: StoryObj = {
  name: "Work 对话示例",
  render: () => (
    <WorkConversationExample scenario="comparison">
      <Example />
    </WorkConversationExample>
  ),
};
