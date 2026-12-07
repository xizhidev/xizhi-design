import { WorkConversationExample } from "./support/work-conversation-example.js";
import { StreamPreview } from "./support/stream-preview.js";
import type { Meta, StoryObj } from "@storybook/react";
import { OptionList } from "../../src/ai-elements/index.js";

function Example() {
  return (
    <StreamPreview steps={3}>
      {(step, playing, cycle) => (
        <OptionList title="输出格式" options={[{ id: 'short', label: '项目摘要', detail: '适合快速阅读' }, { id: 'full', label: '完整报告', detail: '包含所有材料' }, { id: 'check', label: '检查清单', detail: '包含可执行事项' }].slice(0, step)} onConfirm={playing ? undefined : () => {}} />
      )}
    </StreamPreview>
  );
}

export default {
  id: "ai-option-list",
  title: "AI Element/OptionList",
  component: OptionList,
  tags: ["autodocs", "!dev"],
} satisfies Meta;

export const Preview: StoryObj = { name: "交互预览", render: Example };

export const WorkExample: StoryObj = {
  name: "Work 对话示例",
  render: () => (
    <WorkConversationExample scenario="option-list">
      <Example />
    </WorkConversationExample>
  ),
};
