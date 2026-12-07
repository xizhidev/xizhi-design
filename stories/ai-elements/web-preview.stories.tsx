import { WorkConversationExample } from "./support/work-conversation-example.js";
import { StreamPreview } from "./support/stream-preview.js";
import type { Meta, StoryObj } from "@storybook/react";
import { WebPreview } from "../../src/ai-elements/index.js";

function Example() {
  return (
    <StreamPreview steps={3}>
      {(step, playing, cycle) => (
        <WebPreview url="https://example.com" title="项目周报" loading={playing}><article className="grid gap-3 p-5"><strong>项目周报</strong>{step >= 2 && <p>完成组件审查，下一步进行联调和验收。</p>}</article></WebPreview>
      )}
    </StreamPreview>
  );
}

export default {
  id: "ai-web-preview",
  title: "AI Element/WebPreview",
  component: WebPreview,
  tags: ["autodocs", "!dev"],
} satisfies Meta;

export const Preview: StoryObj = { name: "交互预览", render: Example };

export const WorkExample: StoryObj = {
  name: "Work 对话示例",
  render: () => (
    <WorkConversationExample scenario="web-preview">
      <Example />
    </WorkConversationExample>
  ),
};
