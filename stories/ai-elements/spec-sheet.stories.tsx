import { WorkConversationExample } from "./support/work-conversation-example.js";
import { StreamPreview } from "./support/stream-preview.js";
import type { Meta, StoryObj } from "@storybook/react";
import { SpecSheet } from "../../src/ai-elements/index.js";

function Example() {
  return (
    <StreamPreview steps={3}>
      {(step, playing, cycle) => (
        <SpecSheet title="导出设置" subtitle="项目资料" rows={[{ label: '格式', value: '文档', emphasis: true }, { label: '纸张', value: '标准' }, { label: '分页', value: '自动' }]} visibleCount={step} />
      )}
    </StreamPreview>
  );
}

export default {
  id: "ai-spec-sheet",
  title: "AI Element/SpecSheet",
  component: SpecSheet,
  tags: ["autodocs", "!dev"],
} satisfies Meta;

export const Preview: StoryObj = { name: "交互预览", render: Example };

export const WorkExample: StoryObj = {
  name: "Work 对话示例",
  render: () => (
    <WorkConversationExample scenario="spec-sheet">
      <Example />
    </WorkConversationExample>
  ),
};
