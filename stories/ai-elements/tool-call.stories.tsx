import { within } from "@testing-library/react";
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

function RunningTool() {
  const [seconds, setSeconds] = useState(1);
  const [open, setOpen] = useState(false);
  return (
    <div className="grid justify-items-start gap-2">
      <ToolCall label="读取完成" activeLabel="正在读取" query="会议记录" elapsedLabel={`已运行 ${seconds} 秒`} request="读取会议记录" result="" running open={open} onOpenChange={setOpen} />
      <button type="button" className="rounded-md border border-border px-2 py-1 text-sm" onClick={() => setSeconds((value) => value + 1)}>推进一秒</button>
    </div>
  );
}

function CompletedTool() {
  const [open, setOpen] = useState(true);
  return (
    <ToolCall
      label="已提取待办"
      activeLabel="正在提取待办"
      query="会议记录"
      request="提取待办事项"
      result={"1. 确认上线时间\n2. 更新回归清单\n\n共找到两项待办。"}
      running={false}
      open={open}
      onOpenChange={setOpen}
    />
  );
}

export const WorkExample: StoryObj = {
  name: "Work 对话示例",
  render: () => (
    <WorkConversationExample scenario="tool-call" executionOpen>
      <div className="grid gap-3">
        <RunningTool />
        <CompletedTool />
      </div>
    </WorkConversationExample>
  ),
};

export const RunningUpdate: StoryObj = {
  name: "回归：运行数据更新时动画连续",
  tags: ["!dev", "test-only"],
  render: RunningTool,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const spinner = canvasElement.querySelector('[data-slot="tool-running-spinner"]');
    if (!spinner) throw new Error("应显示运行圆环");
    const [animation] = spinner.getAnimations();
    if (!animation && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      throw new Error("运行圆环应有动画");
    }
    canvas.getByRole("button", { name: "推进一秒" }).click();
    await canvas.findByText("已运行 2 秒");
    if (canvasElement.querySelector('[data-slot="tool-running-spinner"]') !== spinner ||
        spinner.getAnimations()[0] !== animation) {
      throw new Error("更新运行时长应保留运行圆环及其动画实例");
    }
  },
};
