import { WorkConversationExample } from "./support/work-conversation-example.js";
import { useEffect, useState } from "react";
import { StreamPreview } from "./support/stream-preview.js";
import type { Meta, StoryObj } from "@storybook/react";
import { ApprovalCard } from "../../src/ai-elements/index.js";

function ApprovalExample({ step, playing }: { step: number; playing: boolean }) {
  const [state, setState] = useState<"request" | "running" | "done" | "denied">("request");
  useEffect(() => {
    if (state !== "running") return;
    const timer = window.setTimeout(() => setState("done"), 1100);
    return () => window.clearTimeout(timer);
  }, [state]);
  return <ApprovalCard state={state} title="允许读取项目资料？" subtitle="这将读取项目文档的标题和内容"
    description={step > 0 ? "用于生成会议摘要。" : undefined}
    details={step > 1 ? [{ label: "资料范围", value: "会议纪要" }] : undefined}
    onAllowOnce={playing ? undefined : () => setState("running")}
    onAlwaysAllow={playing ? undefined : () => setState("running")}
    onDeny={playing ? undefined : () => setState("denied")}
    statusLabel={state === "done" ? "读取完成" : state === "running" ? "正在读取" : state === "denied" ? "已拒绝" : undefined} />;
}

function Example() {
  return (
    <StreamPreview steps={3}>
      {(step, playing, cycle) => (
        <ApprovalExample step={step} playing={playing} />
      )}
    </StreamPreview>
  );
}

export default {
  id: "ai-approval-card",
  title: "AI Element/ApprovalCard",
  component: ApprovalCard,
  tags: ["autodocs", "!dev"],
} satisfies Meta;

export const Preview: StoryObj = { name: "交互预览", render: Example };

export const WorkExample: StoryObj = {
  name: "Work 对话示例",
  render: () => (
    <WorkConversationExample scenario="approval-card">
      <Example />
    </WorkConversationExample>
  ),
};
