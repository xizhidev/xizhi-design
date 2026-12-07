import { WorkConversationExample } from "./support/work-conversation-example.js";
import { StreamPreview } from "./support/stream-preview.js";
import type { Meta, StoryObj } from "@storybook/react";
import { WebSearch } from "../../src/ai-elements/index.js";

function Example() {
  return (
    <StreamPreview steps={3}>
      {(step, playing, cycle) => (
        <WebSearch query="查找设计系统案例" results={[{ title: '组件设计指南', url: 'https://www.assistant-ui.com/' }, { title: '交互可访问性规范', url: 'https://www.w3.org/' }, { title: '界面状态研究', url: 'https://react.dev/' }]} visibleCount={step} searching={playing} cycle={cycle} />
      )}
    </StreamPreview>
  );
}

export default {
  id: "ai-web-search",
  title: "AI Element/WebSearch",
  component: WebSearch,
  tags: ["autodocs", "!dev"],
} satisfies Meta;

export const Preview: StoryObj = { name: "交互预览", render: Example };

export const WorkExample: StoryObj = {
  name: "Work 对话示例",
  render: () => (
    <WorkConversationExample scenario="web-search">
      <Example />
    </WorkConversationExample>
  ),
};
