import { WorkConversationExample } from "./support/work-conversation-example.js";
import { StreamPreview } from "./support/stream-preview.js";
import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { RunActivity, ToolGroup, type RunActivityEntry } from "../../src/ai-elements/index.js";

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

function FileActivity() {
  const [open, setOpen] = useState(false);
  return (
    <ToolGroup
      presentation="inline"
      label="检查项目文件"
      open={open}
      onOpenChange={setOpen}
      tools={[
        { id: "scan", name: "搜索", target: "组件文档", state: "done" },
        { id: "read", name: "读取", target: "主题变量", state: "done" },
      ]}
    />
  );
}

function NestedExample() {
  const [open, setOpen] = useState(false);
  return (
    <RunActivity
      className="w-full max-w-md"
      status="complete"
      statusLabel="运行完成"
      durationLabel="· 15 秒"
      open={open}
      onOpenChange={setOpen}
      entries={[
        { id: "note", kind: "commentary", label: "检查组件", content: "正在核对组件示例与主题变量。" },
        { id: "files", kind: "tool", label: "检查项目文件", content: <FileActivity /> },
        { id: "summary", kind: "commentary", label: "已核对", content: "已检查组件示例和可配置的状态。" },
      ]}
    />
  );
}

export const Nested: StoryObj = { name: "运行记录与工具组折叠", render: NestedExample };


export const Standalone: StoryObj = {
  name: "独立折叠",
  render: () => (
    <RunActivity
      className="w-full max-w-md"
      status="complete"
      statusLabel="运行完成"
      durationLabel="· 15 秒"
      entries={[
        { id: "note", kind: "commentary", label: "核对文档", content: "已核对文档与组件示例。" },
        { id: "check", kind: "tool", label: "检查主题", content: "浅色和深色主题均可用。" },
      ]}
    >
      <p>检查完成。浅色和深色主题均可用。</p>
    </RunActivity>
  ),
};
