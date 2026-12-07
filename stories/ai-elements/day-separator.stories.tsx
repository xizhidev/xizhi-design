import { WorkConversationExample } from "./support/work-conversation-example.js";
import type { Meta, StoryObj } from "@storybook/react";
import { DaySeparator } from "../../src/ai-elements/index.js";

const meta = {
  id: "ai-day-separator",
  title: "AI Element/DaySeparator",
  component: DaySeparator,
  tags: ["autodocs", "!dev"],
  args: { day: "今天", align: "center", showLine: true },
  argTypes: {
    day: { description: "日期标签。" },
    align: {
      description: "日期标签对齐方式。",
      control: "inline-radio",
      options: ["left", "center", "right"],
    },
    showLine: { description: "是否显示分割线。", control: "boolean" },
  },
} satisfies Meta<typeof DaySeparator>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Preview: Story = { name: "交互预览" };

export const Layouts: Story = {
  name: "分割线与对齐",
  render: () => (
    <div className="grid grid-cols-2 gap-x-6">
      <div>
        <p>显示分割线</p>
        <DaySeparator day="左对齐" align="left" />
        <DaySeparator day="居中" align="center" />
        <DaySeparator day="右对齐" align="right" />
      </div>
      <div>
        <p>隐藏分割线</p>
        <DaySeparator day="左对齐" align="left" showLine={false} />
        <DaySeparator day="居中" align="center" showLine={false} />
        <DaySeparator day="右对齐" align="right" showLine={false} />
      </div>
    </div>
  ),
};

export const WorkExample: Story = {
  name: "Work 对话示例",
  render: (args) => (
    <WorkConversationExample scenario="day-separator">
      <DaySeparator {...args} />
    </WorkConversationExample>
  ),
};
