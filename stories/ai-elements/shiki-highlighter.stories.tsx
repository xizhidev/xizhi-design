import { StreamPreview } from "./support/stream-preview.js";
import { WorkConversationExample } from "./support/work-conversation-example.js";
import type { Meta, StoryObj } from "@storybook/react";
import { ShikiHighlighter } from "../../src/ai-elements/index.js";

function Example() {
  const lines = ["const title = '会议记录';", "const date = '周五';", "export { title, date };"];
  return <StreamPreview steps={lines.length}>{(step) =>
    step > 0 && <ShikiHighlighter code={lines.slice(0, step).join("\n")} language="typescript" />
  }</StreamPreview>;
}
export default {
  id: "ai-shiki-highlighter",
  title: "AI Element/ShikiHighlighter",
  component: ShikiHighlighter,
  tags: ["autodocs", "!dev"],
} satisfies Meta;

export const Preview: StoryObj = { name: "交互预览", render: Example };

export const WorkExample: StoryObj = {
  name: "Work 对话示例",
  render: () => (
    <WorkConversationExample scenario="shiki-highlighter">
      <Example />
    </WorkConversationExample>
  ),
};
