import { StreamPreview } from "./support/stream-preview.js";
import { WorkConversationExample } from "./support/work-conversation-example.js";
import type { Meta, StoryObj } from "@storybook/react";
import { InlineCitation } from "../../src/ai-elements/index.js";

function Example() {
  return <StreamPreview steps={3}>{(step) => (
    <div>
      {step > 0 && "已查到这份数据的来源。"}
      {step > 1 && "详细数据见参考资料"}
      {step > 2 && <> <InlineCitation index={1} href="https://example.com" title="参考资料" />。</>}
    </div>
  )}</StreamPreview>;
}
export default {
  id: "ai-inline-citation",
  title: "AI Element/InlineCitation",
  component: InlineCitation,
  tags: ["autodocs", "!dev"],
} satisfies Meta;

export const Preview: StoryObj = { name: "交互预览", render: Example };

export const WorkExample: StoryObj = {
  name: "Work 对话示例",
  render: () => (
    <WorkConversationExample scenario="inline-citation">
      <Example />
    </WorkConversationExample>
  ),
};
