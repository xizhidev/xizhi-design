import { WorkConversationExample } from "./support/work-conversation-example.js";
import { StreamPreview } from "./support/stream-preview.js";
import type { Meta, StoryObj } from "@storybook/react";
import { ToolError } from "../../src/ai-elements/index.js";

function Example() {
  return (
    <StreamPreview steps={3}>
      {(step, playing, cycle) => (
        <ToolError name="读取资料" target="项目文档" message={playing ? '正在重新尝试读取。' : '请求超时，未能读取文档。'} attempt={Math.min(step + 1, 3)} maxAttempts={3} retrying={playing} />
      )}
    </StreamPreview>
  );
}

export default {
  id: "ai-tool-error",
  title: "AI Element/ToolError",
  component: ToolError,
  tags: ["autodocs", "!dev"],
} satisfies Meta;

export const Preview: StoryObj = { name: "交互预览", render: Example };

export const WorkExample: StoryObj = {
  name: "Work 对话示例",
  render: () => (
    <WorkConversationExample scenario="tool-error">
      <Example />
    </WorkConversationExample>
  ),
};
