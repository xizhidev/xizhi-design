import { waitFor, within } from "@testing-library/react";
import { WorkComposerExample } from "./support/work-composer-example.js";
import { WorkConversationExample } from "./support/work-conversation-example.js";
import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { FileText } from "lucide-react";
import { AssistantRuntimeProvider, useLocalRuntime } from "@assistant-ui/react";
import { Composer, SlashCommands } from "../../src/ai-elements/index.js";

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

const skills = Array.from({ length: 12 }, (_, index) => ({
  name: `skill-${index + 1}`,
  description: `示例技能 ${index + 1}`,
  icon: FileText,
}));

const adapter = {
  async run() {
    return { content: [{ type: "text" as const, text: "已收到你的消息。" }] };
  },
};

function ShortPanel() {
  const runtime = useLocalRuntime(adapter);
  const [active, setActive] = useState("");
  const [boundary, setBoundary] = useState<HTMLDivElement | null>(null);
  return (
    <AssistantRuntimeProvider runtime={runtime}>
      <div ref={setBoundary} data-testid="command-boundary" className="relative h-64 w-full max-w-sm overflow-hidden rounded-xl border border-border bg-card p-4">
        <Composer
          placeholder="输入 / 查看技能"
          slashCommands={{ commands: skills, collisionBoundary: boundary ?? undefined, onSelect: setActive }}
        />
        <output aria-label="已选技能" className="mt-2 block text-sm">{active}</output>
      </div>
    </AssistantRuntimeProvider>
  );
}

export const WorkExample: StoryObj = {
  name: "Work 对话示例",
  render: () => (
    <WorkConversationExample scenario="slash-commands">
      <WorkComposerExample showLayouts />
    </WorkConversationExample>
  ),
};

export const ShortCommandPanel: StoryObj = {
  name: "回归：短面板内滚动选择命令",
  tags: ["!dev", "test-only"],
  parameters: {
    docs: { description: { story: "短面板内空间不足时，浮层根据输入框所在位置翻转，并限制菜单高度。" } },
  },
  render: ShortPanel,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const body = within(canvasElement.ownerDocument.body);
    const boundary = canvas.getByTestId("command-boundary");
    const input = canvas.getByRole<HTMLTextAreaElement>("textbox", { name: "输入 / 查看技能" });
    input.focus();
    Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, "value")?.set?.call(input, "/");
    input.dispatchEvent(new Event("input", { bubbles: true }));
    const panel = await body.findByRole("dialog", { name: "技能命令" });
    const command = within(panel).getByRole("button", { name: /\/skill-12/ });
    await waitFor(() => {
      panel.scrollTop = panel.scrollHeight;
      const bounds = command.getBoundingClientRect();
      const panelBounds = panel.getBoundingClientRect();
      if (panelBounds.top < input.getBoundingClientRect().bottom ||
          panelBounds.bottom > boundary.getBoundingClientRect().bottom || panel.scrollTop === 0 ||
          bounds.top < panelBounds.top || bounds.bottom > panelBounds.bottom) {
        throw new Error("弹层应翻到输入框下方，并允许滚动查看最后一项");
      }
    });
    command.click();
    await waitFor(() => {
      if (canvas.getByLabelText("已选技能").textContent !== "skill-12" || input.value !== "/skill-12 ") {
        throw new Error("应选中滚动后的最后一项并填回 Composer 草稿");
      }
    });
    Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, "value")?.set?.call(input, "/skill-");
    input.dispatchEvent(new Event("input", { bubbles: true }));
    await body.findByRole("dialog", { name: "技能命令" });
    input.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowDown", bubbles: true, cancelable: true }));
    await waitFor(() => {
      if (!body.getByRole("button", { name: /\/skill-2\b/ }).hasAttribute("data-active")) {
        throw new Error("方向键应切换当前技能");
      }
    });
    input.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true, cancelable: true }));
    await waitFor(() => {
      if (input.value !== "/skill-2 ") throw new Error("回车应填入当前技能");
    });
  },
};
