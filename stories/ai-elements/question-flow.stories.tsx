import { WorkConversationExample } from "./support/work-conversation-example.js";
import { StreamPreview } from "./support/stream-preview.js";
import type { Meta, StoryObj } from "@storybook/react";
import { QuestionFlow } from "../../src/ai-elements/index.js";

function Example() {
  return (
    <StreamPreview steps={2}>
      {(step, playing, cycle) => (
        <QuestionFlow steps={[{ id: 'format', question: '如何查看结果？', options: [{ id: 'short', label: '项目摘要' }, { id: 'full', label: '完整报告' }] }, { id: 'audience', question: '谁会阅读报告？', options: [{ id: 'team', label: '项目组' }, { id: 'all', label: '全公司' }] }].slice(0, Math.max(1, step))} onComplete={playing ? undefined : () => {}} />
      )}
    </StreamPreview>
  );
}

export default {
  id: "ai-question-flow",
  title: "AI Element/QuestionFlow",
  component: QuestionFlow,
  tags: ["autodocs", "!dev"],
} satisfies Meta;

export const Preview: StoryObj = { name: "交互预览", render: Example };

export const WorkExample: StoryObj = {
  name: "Work 对话示例",
  render: () => (
    <WorkConversationExample scenario="question-flow">
      <Example />
    </WorkConversationExample>
  ),
};
