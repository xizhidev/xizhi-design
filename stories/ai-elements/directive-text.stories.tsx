import { WorkConversationExample } from "./support/work-conversation-example.js";
import type { Meta, StoryObj } from "@storybook/react";
import { DirectiveText } from "../../src/ai-elements/index.js";

const details: Record<string, string> = {
  评审员: "负责核对纪要和待办的协作者。",
  总结: "将当前材料整理成一段摘要。",
  项目纪要: "记录本次会议的讨论、决定和待办。",
  发布计划: "包含发版日期和上线检查项。",
};

function Example() {
  return (
    <DirectiveText
      text="请 @评审员 用 /总结 整理 #项目纪要，再对照 #发布计划。"
      renderPopover={({ id }) => details[id]}
    />
  );
}
export default {
  id: "ai-directive-text",
  title: "AI Element/DirectiveText",
  component: DirectiveText,
  tags: ["autodocs", "!dev"],
} satisfies Meta;

export const Preview: StoryObj = { name: "交互预览", render: Example };

export const WorkExample: StoryObj = {
  name: "Work 对话示例",
  render: () => (
    <WorkConversationExample scenario="directive-text">
      <Example />
    </WorkConversationExample>
  ),
};

export const Mixed: StoryObj = {
  name: "混合指令与普通文本",
  render: () => <DirectiveText text={`/summary @reviewer #release-notes
邮箱 dev@example.com 与网址 https://example.com/docs 保持原文。`}/>,
};
