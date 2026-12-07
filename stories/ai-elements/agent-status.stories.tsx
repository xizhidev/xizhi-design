import { WorkConversationExample } from "./support/work-conversation-example.js";
import { StreamPreview } from "./support/stream-preview.js";
import type { Meta, StoryObj } from "@storybook/react";
import { AgentStatus } from "../../src/ai-elements/index.js";

function Example() {
  return (
    <StreamPreview steps={3}>
      {(step, playing) => (
        <AgentStatus name="资料助手" status={playing ? "running" : "done"} detail={step < 2 ? "正在查找文档" : "检索完成"} />
      )}
    </StreamPreview>
  );
}
export default {
  id: "ai-agent-status",
  title: "AI Element/AgentStatus",
  component: AgentStatus,
  tags: ["autodocs", "!dev"],
} satisfies Meta;

export const Preview: StoryObj = { name: "交互预览", render: Example };

export const WorkExample: StoryObj = {
  name: "Work 对话示例",
  render: () => (
    <WorkConversationExample scenario="agent-status">
      <Example />
    </WorkConversationExample>
  ),
};
