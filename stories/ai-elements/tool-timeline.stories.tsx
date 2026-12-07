import { WorkConversationExample } from "./support/work-conversation-example.js";
import { StreamPreview } from "./support/stream-preview.js";
import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { FileText } from "lucide-react";
import { ToolTimeline } from "../../src/ai-elements/index.js";

function Example() {
  const [open, setOpen] = useState(true);
  return (
    <StreamPreview steps={3}>
      {(step, playing) => (
        <ToolTimeline steps={[{verb:"读取",chip:"会议纪要",icon:FileText},{verb:"校验",chip:"待办事项",icon:FileText},{verb:"汇总",chip:"交付清单",icon:FileText}]} visibleSteps={step} streaming={playing} open={open} onOpenChange={setOpen} restingLabel="查看步骤" activeLabel="正在处理" stats={[]} />
      )}
    </StreamPreview>
  );
}
export default {
  id: "ai-tool-timeline",
  title: "AI Element/ToolTimeline",
  component: ToolTimeline,
  tags: ["autodocs", "!dev"],
} satisfies Meta;

export const Preview: StoryObj = { name: "交互预览", render: Example };

export const WorkExample: StoryObj = {
  name: "Work 对话示例",
  render: () => (
    <WorkConversationExample scenario="tool-timeline">
      <Example />
    </WorkConversationExample>
  ),
};
