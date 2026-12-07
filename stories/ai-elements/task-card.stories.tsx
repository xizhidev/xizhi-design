import { WorkConversationExample } from "./support/work-conversation-example.js";
import { StreamPreview } from "./support/stream-preview.js";
import type { Meta, StoryObj } from "@storybook/react";
import { TaskCard } from "../../src/ai-elements/index.js";

function Example() {
  return (
    <StreamPreview steps={3}>
      {(step, playing, cycle) => (
        <TaskCard title="整理项目报告" status={playing ? 'running' : 'done'} description={step < 2 ? '正在核对资料。' : '已提取项目进度和后续计划。'} />
      )}
    </StreamPreview>
  );
}

export default {
  id: "ai-task-card",
  title: "AI Element/TaskCard",
  component: TaskCard,
  tags: ["autodocs", "!dev"],
} satisfies Meta;

export const Preview: StoryObj = { name: "交互预览", render: Example };

export const WorkExample: StoryObj = {
  name: "Work 对话示例",
  render: () => (
    <WorkConversationExample scenario="task-card">
      <Example />
    </WorkConversationExample>
  ),
};
