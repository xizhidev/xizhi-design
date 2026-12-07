import { WorkConversationExample } from "./support/work-conversation-example.js";
import { StreamPreview } from "./support/stream-preview.js";
import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { ToolCall } from "../../src/ai-elements/index.js";

function Example() {
  const [open, setOpen] = useState(true);
  return (
    <StreamPreview steps={3}>
      {(step, playing) => (
        <ToolCall label="读取资料" activeLabel="正在读取" query="会议纪要" request="查找项目会议记录" result={step > 1 ? "找到一份会议纪要。" : ""} running={playing} open={open} onOpenChange={setOpen} />
      )}
    </StreamPreview>
  );
}
export default {
  id: "ai-tool-call",
  title: "AI Element/ToolCall",
  component: ToolCall,
  tags: ["autodocs", "!dev"],
} satisfies Meta;

export const Preview: StoryObj = { name: "交互预览", render: Example };

export const WorkExample: StoryObj = {
  name: "Work 对话示例",
  render: () => (
    <WorkConversationExample scenario="tool-call">
      <Example />
    </WorkConversationExample>
  ),
};
