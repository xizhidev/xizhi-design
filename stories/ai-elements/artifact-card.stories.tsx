import { WorkConversationExample } from "./support/work-conversation-example.js";
import { StreamPreview } from "./support/stream-preview.js";
import type { Meta, StoryObj } from "@storybook/react";
import { ArtifactCard } from "../../src/ai-elements/index.js";

function Example() {
  return (
    <StreamPreview steps={3}>
      {(step, playing) => (
        <ArtifactCard title="项目周报" kind="文档" description="本周进度和风险" generating={playing} words={step * 180} />
      )}
    </StreamPreview>
  );
}
export default {
  id: "ai-artifact-card",
  title: "AI Element/ArtifactCard",
  component: ArtifactCard,
  tags: ["autodocs", "!dev"],
} satisfies Meta;

export const Preview: StoryObj = { name: "交互预览", render: Example };

export const WorkExample: StoryObj = {
  name: "Work 对话示例",
  render: () => (
    <WorkConversationExample scenario="artifact-card">
      <Example />
    </WorkConversationExample>
  ),
};
