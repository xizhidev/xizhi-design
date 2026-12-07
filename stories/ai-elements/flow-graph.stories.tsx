import { WorkConversationExample } from "./support/work-conversation-example.js";
import { StreamPreview } from "./support/stream-preview.js";
import type { Meta, StoryObj } from "@storybook/react";
import { FlowGraph } from "../../src/ai-elements/index.js";

function Example() {
  return (
    <StreamPreview steps={4}>
      {(step, playing, cycle) => (
        <FlowGraph title="生成报告" nodes={[{ id: 'input', label: '开始', column: 0, row: 1 }, { id: 'search', label: '检索', column: 1, row: 0 }, { id: 'verify', label: '校验', column: 1, row: 2 }, { id: 'summary', label: '汇总', column: 2, row: 1 }].map((node, index) => ({ ...node, state: index === step - 1 && playing ? 'active' : 'done' }))} edges={[{ from: 'input', to: 'search' }, { from: 'input', to: 'verify' }, { from: 'search', to: 'summary' }, { from: 'verify', to: 'summary' }]} visibleCount={step} />
      )}
    </StreamPreview>
  );
}

export default {
  id: "ai-flow-graph",
  title: "AI Element/FlowGraph",
  component: FlowGraph,
  tags: ["autodocs", "!dev"],
} satisfies Meta;

export const Preview: StoryObj = { name: "交互预览", render: Example };

export const WorkExample: StoryObj = {
  name: "Work 对话示例",
  render: () => (
    <WorkConversationExample scenario="flow-graph">
      <Example />
    </WorkConversationExample>
  ),
};
