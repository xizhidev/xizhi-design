import { useState } from "react";
import { waitFor, within } from "@testing-library/react";
import { WorkConversationExample } from "./support/work-conversation-example.js";
import { StreamPreview } from "./support/stream-preview.js";
import type { Meta, StoryObj } from "@storybook/react";
import { OptionList } from "../../src/ai-elements/index.js";

function Example() {
  return (
    <StreamPreview steps={3}>
      {(step, playing, cycle) => (
        <OptionList title="输出格式" options={[{ id: 'short', label: '项目摘要', detail: '适合快速阅读' }, { id: 'full', label: '完整报告', detail: '包含所有材料' }, { id: 'check', label: '检查清单', detail: '包含可执行事项' }].slice(0, step)} onConfirm={playing ? undefined : () => {}} />
      )}
    </StreamPreview>
  );
}

export default {
  id: "ai-option-list",
  title: "AI Element/OptionList",
  component: OptionList,
  tags: ["autodocs", "!dev"],
} satisfies Meta;

export const Preview: StoryObj = { name: "交互预览", render: Example };

function MultipleAnswers({ simulateFailure = false }: { simulateFailure?: boolean }) {
  const [failed, setFailed] = useState(false);
  const [receipt, setReceipt] = useState<{ ids: string[]; text?: string }>();
  return (
    <OptionList
      options={[{ id: "summary", label: "摘要" }, { id: "report", label: "报告" }]}
      selectionMode="multiple"
      minSelections={1}
      maxSelections={2}
      customOption={{ placeholder: "例如 CSV 文件" }}
      choice={receipt?.ids}
      choiceCustomText={receipt?.text}
      onConfirm={(ids, text) => {
        if (simulateFailure && !failed) {
          setFailed(true);
          return Promise.reject(new Error("提交失败，请重试"));
        }
        setReceipt({ ids, text });
      }}
    />
  );
}

export const WorkExample: StoryObj = {
  name: "Work 对话示例",
  render: () => (
    <WorkConversationExample scenario="option-list">
      <MultipleAnswers />
    </WorkConversationExample>
  ),
};

export const OtherOptionReceipt: StoryObj = {
  name: "回归：其他选项的提交与回执",
  tags: ["!dev", "test-only"],
  parameters: {
    docs: { description: { story: "「其他」仍是预设选项。该预设选项提交自己的 ID。启用 customOption 可另外收集自由文本。" } },
  },
  render: function OtherOption() {
    const [submitted, setSubmitted] = useState("");
    return (
      <div>
        <OptionList
          title="输出格式"
          options={[{ id: "report", label: "报告" }, { id: "other", label: "其他" }]}
          onConfirm={(ids) => setSubmitted(JSON.stringify(ids))}
        />
        <output aria-label="提交内容">{submitted}</output>
      </div>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    canvas.getByRole("button", { name: "其他" }).click();
    await waitFor(() => {
      if (canvas.getByLabelText("提交内容").textContent !== '["other"]' ||
          !canvasElement.querySelector('[data-state="receipt"]') ||
          canvas.queryByText("报告")) {
        throw new Error("提交应只包含「其他」的选项 ID，回执应只显示已选项");
      }
    });
  },
};

export const MultipleWithCustomAnswer: StoryObj = {
  name: "多选与自定义回答重试",
  tags: ["!dev", "test-only"],
  render: () => <MultipleAnswers simulateFailure />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    canvas.getByRole("button", { name: "自定义回答" }).click();
    const input = await canvas.findByRole<HTMLTextAreaElement>("textbox", { name: "自定义回答" });
    Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, "value")?.set?.call(input, "CSV 文件");
    input.dispatchEvent(new Event("input", { bubbles: true }));
    const confirm = canvas.getByRole("button", { name: "确认" });
    await canvas.findByText("1 / 2");
    if (confirm.getAttribute("aria-disabled") === "true") {
      throw new Error("只填自由文本也应能提交");
    }
    confirm.click();
    await canvas.findByRole("alert");
    if (input.value !== "CSV 文件") throw new Error("提交失败后应保留输入");
    canvas.getByRole("checkbox", { name: "摘要" }).click();
    await canvas.findByText("2 / 2");
    if (canvas.getByRole("checkbox", { name: "报告" }).getAttribute("aria-disabled") !== "true") {
      throw new Error("自由文本应占用一个多选名额");
    }
    confirm.click();
    await canvas.findByText("CSV 文件");
    if (!canvas.queryByText("摘要") || canvas.queryByText("报告")) {
      throw new Error("受控回执应显示选中的摘要和自由文本");
    }
  },
};
