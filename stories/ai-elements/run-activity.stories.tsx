import { WorkConversationExample } from "./support/work-conversation-example.js";
import { StreamPreview } from "./support/stream-preview.js";
import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { RunActivity, type RunActivityEntry } from "../../src/ai-elements/index.js";

function Example() {
  const [open, setOpen] = useState(true);
  return (
    <StreamPreview steps={3}>
      {(step, playing) => (
        <RunActivity status={playing ? "running" : "complete"} statusLabel={playing ? "正在运行" : "已完成"} entries={[{id:"1",kind:"commentary",label:"查找资料",content:"已读取会议记录。"},{id:"2",kind:"tool",label:"整理资料",content:"已提取待办事项。"}].slice(0,step) as RunActivityEntry[]} open={open} onOpenChange={setOpen} />
      )}
    </StreamPreview>
  );
}
export default {
  id: "ai-run-activity",
  title: "AI Element/RunActivity",
  component: RunActivity,
  tags: ["autodocs", "!dev"],
} satisfies Meta;

export const Preview: StoryObj = { name: "交互预览", render: Example };

export const WorkExample: StoryObj = {
  name: "Work 对话示例",
  render: () => (
    <WorkConversationExample scenario="run-activity">
      <Example />
    </WorkConversationExample>
  ),
};
