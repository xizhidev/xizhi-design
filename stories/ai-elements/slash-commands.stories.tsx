import { WorkConversationExample } from "./support/work-conversation-example.js";
import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { FileText } from "lucide-react";
import { SlashCommands } from "../../src/ai-elements/index.js";

function Example() {
  const [active, setActive] = useState("");
  return (
    <SlashCommands commands={[{ name: "summary", description: "整理当前会话", icon: FileText }]} activeName={active} onSelect={setActive} />
  );
}
export default {
  id: "ai-slash-commands",
  title: "AI Element/SlashCommands",
  component: SlashCommands,
  tags: ["autodocs", "!dev"],
} satisfies Meta;

export const Preview: StoryObj = { name: "交互预览", render: Example };

export const WorkExample: StoryObj = {
  name: "Work 对话示例",
  render: () => (
    <WorkConversationExample scenario="slash-commands">
      <Example />
    </WorkConversationExample>
  ),
};
