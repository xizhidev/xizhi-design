import { WorkConversationExample } from "./support/work-conversation-example.js";
import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { AgentCard } from "../../src/ai-elements/index.js";

function Example() {
  const [connected, setConnected] = useState(false);
  return (
    <AgentCard name="资料助手" description="检索项目资料并整理摘要。" provider="Xizhi" model="资料检索" version="1.0" endpoint="项目工作区" skills={[{ name: "查找资料", description: "查找工作区中的文档" }]} status={connected ? "done" : "idle"} onConnect={() => setConnected(true)} />
  );
}
export default {
  id: "ai-agent-card",
  title: "AI Element/AgentCard",
  component: AgentCard,
  tags: ["autodocs", "!dev"],
} satisfies Meta;

export const Preview: StoryObj = { name: "交互预览", render: Example };

export const WorkExample: StoryObj = {
  name: "Work 对话示例",
  render: () => (
    <WorkConversationExample scenario="agent-card">
      <Example />
    </WorkConversationExample>
  ),
};
