import { WorkConversationExample } from "./support/work-conversation-example.js";
import { StreamPreview } from "./support/stream-preview.js";
import type { Meta, StoryObj } from "@storybook/react";
import { SubagentList } from "../../src/ai-elements/index.js";

function Example() {
  return (
    <StreamPreview steps={4}>
      {(step, playing, cycle) => (
        <SubagentList title="协作成员" agents={[{ name: '检索助手', detail: '查找项目资料', status: step >= 2 ? 'done' : 'running', progress: Math.min(step * 50, 100) }, { name: '摘要助手', detail: '整理会议要点', status: step >= 4 ? 'done' : 'running', progress: Math.max(0, step - 2) * 50 }]} />
      )}
    </StreamPreview>
  );
}

export default {
  id: "ai-subagent-list",
  title: "AI Element/SubagentList",
  component: SubagentList,
  tags: ["autodocs", "!dev"],
} satisfies Meta;

export const Preview: StoryObj = { name: "交互预览", render: Example };

export const WorkExample: StoryObj = {
  name: "Work 对话示例",
  render: () => (
    <WorkConversationExample scenario="subagent-list">
      <Example />
    </WorkConversationExample>
  ),
};
