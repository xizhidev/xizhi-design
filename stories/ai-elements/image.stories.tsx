import { WorkConversationExample } from "./support/work-conversation-example.js";
import type { Meta, StoryObj } from "@storybook/react";
import { Image } from "../../src/ai-elements/index.js";

function Example() {
  const image = new URL("./sample-image.svg", import.meta.url);
  return (
    <Image image={image.href} filename="上传入口插图.png" />
  );
}
export default {
  id: "ai-image",
  title: "AI Element/Image",
  component: Image,
  tags: ["autodocs", "!dev"],
} satisfies Meta;

export const Preview: StoryObj = { name: "交互预览", render: Example };

export const WorkExample: StoryObj = {
  name: "Work 对话示例",
  render: () => (
    <WorkConversationExample scenario="image">
      <Example />
    </WorkConversationExample>
  ),
};
