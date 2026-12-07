import { WorkConversationExample } from "./support/work-conversation-example.js";
import { StreamPreview } from "./support/stream-preview.js";
import type { Meta, StoryObj } from "@storybook/react";
import { Timeline } from "../../src/ai-elements/index.js";

function Example() {
  return (
    <StreamPreview steps={3}>
      {(step, playing, cycle) => (
        <Timeline title="项目记录" events={[{ id: '1', title: '项目启动', time: '周一', when: 'past' }, { id: '2', title: '完成设计', time: '周三', when: 'now' }, { id: '3', title: '交付验收', time: '周五', when: 'future' }]} visibleCount={step} />
      )}
    </StreamPreview>
  );
}

export default {
  id: "ai-timeline",
  title: "AI Element/Timeline",
  component: Timeline,
  tags: ["autodocs", "!dev"],
} satisfies Meta;

export const Preview: StoryObj = { name: "交互预览", render: Example };

export const WorkExample: StoryObj = {
  name: "Work 对话示例",
  render: () => (
    <WorkConversationExample scenario="timeline">
      <Example />
    </WorkConversationExample>
  ),
};
