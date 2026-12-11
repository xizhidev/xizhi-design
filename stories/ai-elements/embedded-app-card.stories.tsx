import { AssistantRuntimeProvider, MessagePrimitive, ThreadPrimitive, useLocalRuntime } from "@assistant-ui/react";
import type { Meta, StoryObj } from "@storybook/react";
import { useEffect, useRef, useState } from "react";
import { ArtifactPreview, Composer, EmbeddedCard, McpAppFrame, WebPreview } from "../../src/ai-elements/index.js";
import { Button } from "../../src/components/button.js";
import { Input } from "../../src/components/input.js";

import { WorkConversationExample } from "./support/work-conversation-example.js";
import { StreamPreview } from "./support/stream-preview.js";

// Mirrors the choices returned by Work's show_pizza_picker MCP tool.
const pizzas = [
  { name: "Margherita", description: "番茄、罗勒与马苏里拉", price: 68 },
  { name: "Pepperoni", description: "意式辣香肠与双倍芝士", price: 78 },
  { name: "Truffle Funghi", description: "松露、蘑菇与芝麻菜", price: 88 },
];

const pizzaApp = `<!doctype html>
<html lang="zh"><meta charset="utf-8">
<style>
  body { font: 15px system-ui; margin: 16px; color-scheme: light dark; }
  button { display: block; width: 100%; text-align: left; font: inherit; border: 1px solid GrayText; border-radius: 8px; padding: 10px; background: Canvas; color: CanvasText; cursor: pointer; margin: 8px 0; }
</style>
<p>请选择一款披萨。</p>
${pizzas.map(({ name, description, price }) => `<button type="button" data-name="${name}" data-price="${price}">${name} · ${description} · ¥${price}</button>`).join("")}
<script>
  document.body.addEventListener('click', (event) => {
    const choice = event.target.closest('button')?.dataset;
    if (!choice?.name) return;
    const text = '我在 MCP App 中选择了 ' + choice.name + '（¥' + choice.price + '），请根据这个选择继续。';
    parent.postMessage({ jsonrpc: '2.0', id: 1, method: 'ui/message',
      params: { role: 'user', content: [{ type: 'text', text }] } }, '*');
  });
</script></html>`;

const pizzaSandbox = `<!doctype html><html lang="zh"><meta charset="utf-8">
<style>html, body, iframe { margin: 0; width: 100%; height: 100%; border: 0; display: block; }</style>
<iframe title="披萨选择应用" sandbox="allow-scripts" srcdoc="${pizzaApp.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;")}"></iframe>
<script>
  const app = document.querySelector('iframe');
  window.addEventListener('message', (event) => {
    if (event.source === app.contentWindow && event.origin === 'null' &&
        event.data?.jsonrpc === '2.0' && event.data?.method === 'ui/message') {
      parent.postMessage(event.data, '*');
    }
  });
</script></html>`;

function PizzaFrame({ onMessage }: { onMessage: (text: string) => void }) {
  const frame = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    function receive(event: MessageEvent) {
      if (!frame.current?.contentWindow || event.source !== frame.current.contentWindow || event.origin !== "null" ||
          event.data?.jsonrpc !== "2.0" || event.data?.method !== "ui/message") return;
      const { role, content } = event.data.params ?? {};
      const message = Array.isArray(content) && content.length === 1 ? content[0] : undefined;
      if (role !== "user" || message?.type !== "text") return;
      const validChoice = pizzas.some(({ name, price }) => message.text ===
        `我在 MCP App 中选择了 ${name}（¥${price}），请根据这个选择继续。`);
      if (validChoice) onMessage(message.text);
    }

    window.addEventListener("message", receive);
    return () => window.removeEventListener("message", receive);
  }, [onMessage]);

  return <McpAppFrame ref={frame} title="披萨选择器沙箱" sandboxDocument={pizzaSandbox} height={235} />;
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
          <div className="mx-auto w-full max-w-xl"><EmbeddedCard heading="披萨选择器" loading /></div>
        ) : (
          <EmbeddedCard heading="披萨选择器" className="mx-auto max-w-xl">
            <PizzaFrame onMessage={(text) => {
              const composer = runtime.thread.composer;
              const draft = composer.getState().text;
              composer.setText(draft.trim() ? draft + "\n" + text : text);
            }} />
          </EmbeddedCard>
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
  title: "AI Element/EmbeddedCard",
  component: EmbeddedCard,
  tags: ["autodocs", "!dev"],
  excludeStories: ["PizzaPickerExample", "StandaloneExample"],
} satisfies Meta<typeof EmbeddedCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Preview: Story = { name: "MCP App · 助手披萨选择", render: PizzaPickerExample };

export function StandaloneExample() {
  const [selection, setSelection] = useState("");

  return (
    <div className="mx-auto grid w-full max-w-2xl gap-3">
      <PizzaFrame onMessage={setSelection} />
      {selection && <p role="status" className="text-sm text-muted-foreground">{selection}</p>}
    </div>
  );
}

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

function TaskFormExample() {
  const [title, setTitle] = useState("核对上线清单");
  const [savedTitle, setSavedTitle] = useState("");

  return (
    <EmbeddedCard heading="确认待办" fullscreen={false} className="w-full max-w-md">
      <form className="grid gap-3 p-4" onSubmit={(event) => {
        event.preventDefault();
        if (title.trim()) setSavedTitle(title.trim());
      }}>
        <label className="grid gap-2 text-sm">
          待办名称
          <Input value={title} onChange={(event) => setTitle(event.target.value)} required />
        </label>
        <Button type="submit" size="sm" className="justify-self-start" disabled={!title.trim()}>保存待办</Button>
        {savedTitle && <p role="status" className="text-sm text-muted-foreground">已保存「{savedTitle}」</p>}
      </form>
    </EmbeddedCard>
  );
}

const deliveries = [
  { name: "接口联调", status: "已完成" },
  { name: "性能回归", status: "进行中" },
  { name: "发布验收", status: "进行中" },
];

function DeliveryPanelExample() {
  const [activeOnly, setActiveOnly] = useState(false);
  const visible = activeOnly ? deliveries.filter(item => item.status === "进行中") : deliveries;

  return (
    <EmbeddedCard heading="交付进度" statusText={`${visible.length} 项`} className="w-full max-w-md">
      <div className="grid gap-3 p-4 text-sm">
        <label className="flex items-center gap-2">
          <input type="checkbox" checked={activeOnly} onChange={(event) => setActiveOnly(event.target.checked)} />
          仅显示进行中的事项
        </label>
        <ul className="divide-y divide-border">
          {visible.map(({ name, status }) => (
            <li key={name} className="flex justify-between gap-3 py-2">
              <span>{name}</span><span className="text-muted-foreground">{status}</span>
            </li>
          ))}
        </ul>
      </div>
    </EmbeddedCard>
  );
}

export const TaskForm: Story = { name: "待办确认表单", render: TaskFormExample };
export const DeliveryPanel: Story = { name: "交付进度面板", render: DeliveryPanelExample };

export const EmbeddedWebPage: Story = {
  name: "网页预览 · 项目交付看板",
  parameters: { layout: "padded" },
  render: () => (
    <EmbeddedCard heading="项目交付看板" className="mx-auto w-full max-w-xl">
      <WebPreview url={new URL("examples/delivery-plan.html", window.location.href).href} title="项目交付看板网页" className="max-w-none rounded-none border-0" />
    </EmbeddedCard>
  ),
};

export const EmbeddedMap: Story = {
  name: "交互地图 · 滨水步行路线",
  parameters: { layout: "padded" },
  render: () => (
    <EmbeddedCard heading="滨水步行路线" className="mx-auto w-full max-w-xl">
      <ArtifactPreview
        status="ready"
        artifact={{
          id: "waterfront-walk",
          kind: "map",
          name: "滨水公园",
          map: {
            bounds: [0, 0, 640, 380],
            areas: [
              { id: "river", kind: "water", points: [[0, 270], [175, 238], [340, 295], [500, 248], [640, 290], [640, 380], [0, 380]] },
              { id: "park", kind: "park", points: [[115, 92], [485, 66], [538, 181], [420, 245], [230, 237], [132, 190]] },
            ],
            routes: [{ id: "walk", points: [[108, 178], [240, 142], [337, 176], [444, 192], [514, 158]] }],
            markers: [
              { id: "west", point: [108, 178], label: "西门", detail: "步行路线起点。" },
              { id: "lawn", point: [337, 176], label: "中央草坪", detail: "可在这里停留休息。" },
              { id: "lookout", point: [514, 158], label: "观景台", detail: "步行路线终点。" },
            ],
          },
        }}
      />
    </EmbeddedCard>
  ),
};
