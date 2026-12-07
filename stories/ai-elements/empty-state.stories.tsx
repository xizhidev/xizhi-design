import { useState } from "react";
import { StreamPreview } from "./support/stream-preview.js";
import type { Meta, StoryObj } from "@storybook/react";
import { EmptyState, EmptyStateGreeting, EmptyStateSuggestions, EmptyStateSuggestion, EmptyStateComposer } from "../../src/ai-elements/index.js";

function EmptyExample({ step }: { step: number }) {
  const [selected, setSelected] = useState("");
  return <EmptyState>
    <EmptyStateGreeting>今天想做什么？</EmptyStateGreeting>
    <EmptyStateSuggestions>
      {["整理会议纪要", "生成项目周报", "查找项目文档"].slice(0, step).map((label, index) => (
        <EmptyStateSuggestion key={label} index={index} onClick={() => setSelected(label)}>{label}</EmptyStateSuggestion>
      ))}
    </EmptyStateSuggestions>
    <EmptyStateComposer placeholder={selected || "输入你的问题"} />
  </EmptyState>;
}

function Example() {
  return (
    <StreamPreview steps={3}>
      {(step, playing, cycle) => (
        <EmptyExample step={step} />
      )}
    </StreamPreview>
  );
}

export default {
  id: "ai-empty-state",
  title: "AI Element/EmptyState",
  component: EmptyState,
  tags: ["autodocs", "!dev"],
} satisfies Meta;

export const Preview: StoryObj = { name: "交互预览", render: Example };
