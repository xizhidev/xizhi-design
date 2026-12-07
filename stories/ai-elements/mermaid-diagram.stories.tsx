import { StreamPreview } from "./support/stream-preview.js";
import { WorkConversationExample } from "./support/work-conversation-example.js";
import type { Meta, StoryObj } from "@storybook/react";
import { MermaidDiagram } from "../../src/ai-elements/index.js";

function Example() {
  const lines = ["  A[收集资料] --> B[提取要点]", "  B --> C[生成报告]", "  C --> D[人工核对]"];
  return <StreamPreview steps={lines.length}>{(step) =>
    step > 0 && <MermaidDiagram code={["graph LR", ...lines.slice(0, step)].join("\n")} />
  }</StreamPreview>;
}
export default {
  id: "ai-mermaid-diagram",
  title: "AI Element/MermaidDiagram",
  component: MermaidDiagram,
  tags: ["autodocs", "!dev"],
} satisfies Meta;

export const Preview: StoryObj = { name: "交互预览", render: Example };

export const WorkExample: StoryObj = {
  name: "Work 对话示例",
  render: () => (
    <WorkConversationExample scenario="mermaid-diagram">
      <Example />
    </WorkConversationExample>
  ),
};
