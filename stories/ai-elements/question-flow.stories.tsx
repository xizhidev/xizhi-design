import { useState } from "react";
import { waitFor, within } from "@testing-library/react";
import { WorkConversationExample } from "./support/work-conversation-example.js";
import { StreamPreview } from "./support/stream-preview.js";
import type { Meta, StoryObj } from "@storybook/react";
import { QuestionFlow } from "../../src/ai-elements/index.js";

function Example() {
  return (
    <StreamPreview steps={2}>
      {(step, playing, cycle) => (
        <QuestionFlow steps={[{ id: 'format', question: '如何查看结果？', options: [{ id: 'short', label: '项目摘要' }, { id: 'full', label: '完整报告' }] }, { id: 'audience', question: '谁会阅读报告？', options: [{ id: 'team', label: '项目组' }, { id: 'all', label: '全公司' }] }].slice(0, Math.max(1, step))} onComplete={playing ? undefined : () => {}} />
      )}
    </StreamPreview>
  );
}

export default {
  id: "ai-question-flow",
  title: "AI Element/QuestionFlow",
  component: QuestionFlow,
  tags: ["autodocs", "!dev"],
} satisfies Meta;

export const Preview: StoryObj = { name: "交互预览", render: Example };

function CustomQuestions() {
  const [submitted, setSubmitted] = useState("");
  return (
    <div>
      <QuestionFlow
        steps={[
          { id: "format", question: "选择格式", options: [{ id: "report", label: "报告" }], customOption: {} },
          { id: "audience", question: "选择读者", options: [{ id: "team", label: "项目组" }] },
        ]}
        onComplete={(answers, customAnswers) => setSubmitted(JSON.stringify({ answers, customAnswers }))}
      />
      <output aria-label="提交内容">{submitted}</output>
    </div>
  );
}

export const WorkExample: StoryObj = {
  name: "Work 对话示例",
  render: () => (
    <WorkConversationExample scenario="question-flow">
      <CustomQuestions />
    </WorkConversationExample>
  ),
};

export const AnswerReceipt: StoryObj = {
  name: "回归：返回上一步后提交两题",
  tags: ["!dev", "test-only"],
  parameters: {
    docs: { description: { story: "此用例检查询问流程的选项 ID 提交与中文回执。自由文本回答见「自定义回答与回执」。" } },
  },
  render: function Questions() {
    const [submitted, setSubmitted] = useState("");
    return (
      <div>
        <QuestionFlow
          steps={[
            { id: "format", question: "选择格式", options: [{ id: "report", label: "报告" }, { id: "summary", label: "摘要" }] },
            { id: "audience", question: "选择读者", options: [{ id: "team", label: "项目组" }] },
          ]}
          onComplete={(answers) => setSubmitted(JSON.stringify(answers))}
        />
        <output aria-label="提交内容">{submitted}</output>
      </div>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    canvas.getByRole("button", { name: "报告" }).click();
    (await canvas.findByRole("button", { name: "上一步" })).click();
    (await canvas.findByRole("button", { name: "摘要" })).click();
    (await canvas.findByRole("button", { name: "项目组" })).click();
    await waitFor(() => {
      const receipt = canvasElement.querySelector<HTMLElement>('[data-slot="question-flow"][data-state="receipt"]');
      if (canvas.getByLabelText("提交内容").textContent !== '{"format":["summary"],"audience":["team"]}' ||
          !receipt || !within(receipt).queryByText("摘要") || !within(receipt).queryByText("项目组")) {
        throw new Error("提交与回执应使用修改后的第一题答案以及第二题答案");
      }
    });
  },
};

export const CustomAnswer: StoryObj = {
  name: "自定义回答与回执",
  tags: ["!dev", "test-only"],
  render: CustomQuestions,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    canvas.getByRole("button", { name: "自定义回答" }).click();
    const input = await canvas.findByRole<HTMLTextAreaElement>("textbox", { name: "自定义回答" });
    Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, "value")?.set?.call(input, "  CSV 文件  ");
    input.dispatchEvent(new Event("input", { bubbles: true }));
    canvas.getByRole("button", { name: "下一步" }).click();
    (await canvas.findByRole("button", { name: "上一步" })).click();
    const restored = await canvas.findByRole<HTMLTextAreaElement>("textbox", { name: "自定义回答" });
    if (restored.value !== "CSV 文件") throw new Error("返回上一步时应恢复自定义回答");
    canvas.getByRole("button", { name: "下一步" }).click();
    (await canvas.findByRole("button", { name: "项目组" })).click();
    await waitFor(() => {
      if (canvas.getByLabelText("提交内容").textContent !==
          '{"answers":{"format":[],"audience":["team"]},"customAnswers":{"format":"CSV 文件"}}' ||
          !canvas.queryByText("CSV 文件")) {
        throw new Error("应提交去除首尾空白的自由文本，并在回执显示");
      }
    });
  },
};
