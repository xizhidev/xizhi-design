import { AssistantRuntimeProvider, MessagePrimitive, ThreadPrimitive, useLocalRuntime } from "@assistant-ui/react";
import type { Meta, StoryObj } from "@storybook/react";
import { Composer, EmbeddedAppCard } from "../../src/ai-elements/index.js";
import { WorkAssistant, WorkConversationExample } from "./support/work-conversation-example.js";
import { StreamPreview } from "./support/stream-preview.js";
import { Button } from "../../src/components/button.js";

// Mirrors the choices returned by Work's show_pizza_picker MCP tool.
const pizzas = [
  { name: "Margherita", description: "番茄、罗勒与马苏里拉", price: 68 },
  { name: "Pepperoni", description: "意式辣香肠与双倍芝士", price: 78 },
  { name: "Truffle Funghi", description: "松露、蘑菇与芝麻菜", price: 88 },
];

function PizzaPicker({ onMessage }: { onMessage: (text: string) => void }) {
  return (
    <div className="mx-auto grid w-full max-w-xl gap-3">
      <EmbeddedAppCard heading="披萨选择器">
        <div className="grid gap-3 p-4">
          <p className="text-sm text-muted-foreground">请选择一款披萨。</p>
          {pizzas.map((pizza) => (
            <Button
              key={pizza.name}
              type="button"
              variant="outline"
              className="h-auto justify-between whitespace-normal py-2 text-left"
              onClick={() => onMessage(`我在 MCP App 中选择了 ${pizza.name}（¥${pizza.price}），请根据这个选择继续。`)}
            >
              <span className="grid gap-1">
                <strong>{pizza.name}</strong>
                <span className="text-xs text-muted-foreground">{pizza.description}</span>
              </span>
              <span>¥{pizza.price}</span>
            </Button>
          ))}
        </div>
      </EmbeddedAppCard>
    </div>
  );
}

const adapter = {
  async *run({ abortSignal }: { abortSignal: AbortSignal }) {
    let text = "";
    for (const fragment of ["收到，", "我已记下你确认的披萨选择。", "如果还有口味要求，可以继续告诉我。"]) {
      await new Promise((resolve) => setTimeout(resolve, 300));
      if (abortSignal.aborted) return;
      text += fragment;
      yield { content: [{ type: "text" as const, text }] };
    }
  },
};

function SentMessage() {
  return (
    <MessagePrimitive.Root className="work-example-user">
      <div className="work-example-bubble"><MessagePrimitive.Parts /></div>
    </MessagePrimitive.Root>
  );
}

function AssistantReply() {
  return (
    <MessagePrimitive.Root className="grid gap-2">
      <WorkAssistant />
      <div role="status"><MessagePrimitive.Parts /></div>
    </MessagePrimitive.Root>
  );
}

const openingFragments = ["我帮你", "打开披萨选择器。", "你可以在卡片里选好，再确认发送。"];

function PizzaConversation({ step }: { step: number }) {
  const runtime = useLocalRuntime(adapter);
  return (
    <AssistantRuntimeProvider runtime={runtime}>
      <WorkConversationExample scenario="embedded-app-card" composer={<Composer placeholder="描述你的任务。" />}>
        <p>{openingFragments.slice(0, step).join("")}</p>
        {step < openingFragments.length ? (
          <div className="mx-auto w-full max-w-xl"><EmbeddedAppCard heading="披萨选择器" loading /></div>
        ) : (
          <PizzaPicker onMessage={(text) => runtime.thread.composer.setText(text)} />
        )}
        <ThreadPrimitive.Messages components={{ UserMessage: SentMessage, AssistantMessage: AssistantReply }} />
      </WorkConversationExample>
    </AssistantRuntimeProvider>
  );
}

export function PizzaPickerExample() {
  return (
    <StreamPreview steps={openingFragments.length} interval={450}>
      {(step) => <PizzaConversation step={step} />}
    </StreamPreview>
  );
}

const meta = {
  id: "ai-embedded-app-card",
  title: "AI Element/EmbeddedAppCard",
  component: EmbeddedAppCard,
  tags: ["autodocs", "!dev"],
  excludeStories: ["PizzaPickerExample"],
} satisfies Meta<typeof EmbeddedAppCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Preview: Story = { name: "MCP App · 助手披萨选择", render: PizzaPickerExample };

export const Loading: Story = {
  name: "加载中",
  args: { heading: "披萨选择器", loading: true },
};

export const Failure: Story = {
  name: "加载失败",
  args: {
    heading: "披萨选择器",
    statusText: "加载失败",
    error: "披萨选择器连接超时。",
    fallback: "今日可选：经典玛格丽特、意式辣香肠、松露蘑菇。可以直接在对话中告诉助手你的选择。",
  },
};
