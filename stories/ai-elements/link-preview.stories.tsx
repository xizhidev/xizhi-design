import { WorkConversationExample } from "./support/work-conversation-example.js";
import { StreamPreview } from "./support/stream-preview.js";
import type { Meta, StoryObj } from "@storybook/react";
import { LinkPreview } from "../../src/ai-elements/index.js";

function Example() {
  return (
    <StreamPreview steps={3}>
      {(step, playing, cycle) => (
        <LinkPreview url="https://www.assistant-ui.com/" title={step >= 1 ? '对话界面组件库' : undefined} description={step >= 2 ? '查看会话、工具调用和结构化输出示例。' : undefined} image={step >= 3 ? new URL('./sample-image.svg', import.meta.url).href : undefined} />
      )}
    </StreamPreview>
  );
}

export default {
  id: "ai-link-preview",
  title: "AI Element/LinkPreview",
  component: LinkPreview,
  tags: ["autodocs", "!dev"],
} satisfies Meta;

export const Preview: StoryObj = { name: "交互预览", render: Example };

export const WorkExample: StoryObj = {
  name: "Work 对话示例",
  render: () => (
    <WorkConversationExample scenario="link-preview">
      <Example />
    </WorkConversationExample>
  ),
};
