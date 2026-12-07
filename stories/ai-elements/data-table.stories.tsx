import { WorkConversationExample } from "./support/work-conversation-example.js";
import { StreamPreview } from "./support/stream-preview.js";
import type { Meta, StoryObj } from "@storybook/react";
import { DataTable } from "../../src/ai-elements/index.js";

function Example() {
  return (
    <StreamPreview steps={3}>
      {(step) => (
        <DataTable title="周报汇总" columns={["项目","状态"]} rows={[["设计规范","已完成"],["交互验收","进行中"],["组件发布","待处理"]].slice(0,step)} />
      )}
    </StreamPreview>
  );
}
export default {
  id: "ai-data-table",
  title: "AI Element/DataTable",
  component: DataTable,
  parameters: { layout: "padded" },
  tags: ["autodocs", "!dev"],
} satisfies Meta;

export const Preview: StoryObj = { name: "交互预览", render: Example };

export const WorkExample: StoryObj = {
  name: "Work 对话示例",
  render: () => (
    <WorkConversationExample scenario="data-table">
      <Example />
    </WorkConversationExample>
  ),
};
