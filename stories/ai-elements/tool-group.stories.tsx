import { WorkConversationExample } from "./support/work-conversation-example.js";
import { StreamPreview } from "./support/stream-preview.js";
import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { ToolGroup, type GroupedTool } from "../../src/ai-elements/index.js";

function Example() {
  const [open, setOpen] = useState(true);
  return (
    <StreamPreview steps={3}>
      {(step, playing) => (
        <ToolGroup label="资料检索" tools={[{id:"1",name:"搜索",target:"会议记录",state:step > 1 ? "done" : "running"},{id:"2",name:"读取",target:"项目资料",state:playing ? "running" : "done"}].slice(0,step) as GroupedTool[]} open={open} onOpenChange={setOpen} />
      )}
    </StreamPreview>
  );
}
export default {
  id: "ai-tool-group",
  title: "AI Element/ToolGroup",
  component: ToolGroup,
  tags: ["autodocs", "!dev"],
} satisfies Meta;

export const Preview: StoryObj = { name: "交互预览", render: Example };

export const WorkExample: StoryObj = {
  name: "Work 对话示例",
  render: () => (
    <WorkConversationExample scenario="tool-group">
      <Example />
    </WorkConversationExample>
  ),
};

function InlineExample() {
  return (
    <ToolGroup
      presentation="inline"
      label="检查项目文件"
      defaultOpen
      tools={[
        { id: "scan", name: "搜索", target: "组件文档", state: "done" },
        { id: "read", name: "读取", target: "主题变量", state: "running" },
      ]}
    />
  );
}

export const Inline: StoryObj = { name: "行内折叠", render: InlineExample };
