import { WorkConversationExample } from "./support/work-conversation-example.js";
import { StreamPreview } from "./support/stream-preview.js";
import type { Meta, StoryObj } from "@storybook/react";
import { TodoList } from "../../src/ai-elements/index.js";

function Example() {
  return (
    <StreamPreview steps={3}>
      {(step, playing, cycle) => (
        <TodoList title="交付清单" items={([{ id: '1', text: '整理资料', status: step >= 2 ? 'done' : 'active' }, { id: '2', text: '生成报告', status: step >= 3 ? 'done' : 'active' }, { id: '3', text: '交付检查', status: 'pending' }] as const).slice(0, Math.max(1, step))} />
      )}
    </StreamPreview>
  );
}

export default {
  id: "ai-todo-list",
  title: "AI Element/TodoList",
  component: TodoList,
  tags: ["autodocs", "!dev"],
} satisfies Meta;

export const Preview: StoryObj = { name: "交互预览", render: Example };

export const WorkExample: StoryObj = {
  name: "Work 对话示例",
  render: () => (
    <WorkConversationExample scenario="todo-list">
      <Example />
    </WorkConversationExample>
  ),
};
