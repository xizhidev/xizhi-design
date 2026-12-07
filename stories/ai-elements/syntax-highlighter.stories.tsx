import { StreamPreview } from "./support/stream-preview.js";
import { WorkConversationExample } from "./support/work-conversation-example.js";
import type { Meta, StoryObj } from "@storybook/react";
import { SyntaxHighlighter } from "../../src/ai-elements/index.js";

function Example() {
  const lines = ["const title = '会议记录';", "const heading = <h2>{title}</h2>;"];
  return <StreamPreview steps={lines.length}>{(step) =>
    step > 0 && <SyntaxHighlighter code={lines.slice(0, step).join("\n")} language="tsx"
      components={{ Pre: ({ children }) => <pre className="max-w-full overflow-auto rounded-lg bg-muted p-3 text-foreground">{children}</pre>, Code: ({ children }) => <code>{children}</code> }} />
  }</StreamPreview>;
}
export default {
  id: "ai-syntax-highlighter",
  title: "AI Element/SyntaxHighlighter",
  component: SyntaxHighlighter,
  tags: ["autodocs", "!dev"],
} satisfies Meta;

export const Preview: StoryObj = { name: "交互预览", render: Example };

export const WorkExample: StoryObj = {
  name: "Work 对话示例",
  render: () => (
    <WorkConversationExample scenario="syntax-highlighter">
      <Example />
    </WorkConversationExample>
  ),
};
