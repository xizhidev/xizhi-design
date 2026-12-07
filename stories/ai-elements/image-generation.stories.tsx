import { WorkConversationExample } from "./support/work-conversation-example.js";
import { StreamPreview } from "./support/stream-preview.js";
import type { Meta, StoryObj } from "@storybook/react";
import { ImageGeneration } from "../../src/ai-elements/index.js";

function Example() {
  return (
    <StreamPreview steps={3}>
      {(step, playing, cycle) => (
        <ImageGeneration prompt="蓝色几何图形" status={playing ? 'running' : 'complete'} image={new URL('./sample-image.svg', import.meta.url).href} />
      )}
    </StreamPreview>
  );
}

export default {
  id: "ai-image-generation",
  title: "AI Element/ImageGeneration",
  component: ImageGeneration,
  tags: ["autodocs", "!dev"],
} satisfies Meta;

export const Preview: StoryObj = { name: "交互预览", render: Example };

export const WorkExample: StoryObj = {
  name: "Work 对话示例",
  render: () => (
    <WorkConversationExample scenario="image-generation">
      <Example />
    </WorkConversationExample>
  ),
};
