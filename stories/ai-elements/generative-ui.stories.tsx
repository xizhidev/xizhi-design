import { casePrompts, generativeCases } from "./support/generative-cases.js";
import { useState } from "react";
import { cardScenarios, toGenerativeNode } from "./support/a2ui-cards.js";
import { WorkConversationExample } from "./support/work-conversation-example.js";
import { StreamPreview } from "./support/stream-preview.js";
import type { Meta, StoryObj } from "@storybook/react";
import { GenerativeUI } from "../../src/ai-elements/index.js";

function Json({ label, value }: { label: string; value: string }) {
  return (
    <details>
      <summary className="w-fit cursor-pointer text-sm">{label}</summary>
      <pre className="mt-2 max-h-64 overflow-auto rounded-lg border border-border bg-card p-3 text-xs text-card-foreground">{value}</pre>
    </details>
  );
}

function A2UIExample({ index = 0 }: { index?: number } = {}) {
  const scenario = cardScenarios[index];
  return (
    <StreamPreview steps={scenario.messages.length}>
      {(step, playing) => {
        const received = scenario.messages.slice(0, step);
        const node = toGenerativeNode(received);
        return (
          <div className="grid w-full min-w-0 gap-3">
            <span role="status" className="text-sm text-muted-foreground">
              {playing ? "正在生成卡片" : "生成完成"} · {step}/{scenario.messages.length}
            </span>
            {node !== null && <GenerativeUI node={node} />}
            <Json label="查看 A2UI JSON" value={received.map((message) => JSON.stringify(message)).join("\n")} />
          </div>
        );
      }}
    </StreamPreview>
  );
}

function CaseFrame({ scenario, step, playing }: {
  scenario: (typeof generativeCases)[keyof typeof generativeCases];
  step: number;
  playing: boolean;
}) {
  const [result, setResult] = useState<{ message: string; input?: unknown }>();
  const [reset, setReset] = useState(0);
  const node = {
    ...scenario,
    _type: "Card",
    confirm: playing ? undefined : "confirm" in scenario ? scenario.confirm : undefined,
    cancel: playing ? undefined : "cancel" in scenario ? scenario.cancel : undefined,
    children: scenario.children.slice(0, step),
  };
  return (
    <div className="grid w-full min-w-0 gap-3">
      <span role="status" className="text-sm text-muted-foreground">{playing ? "正在生成卡片" : "生成完成"}</span>
      {step > 0 && <GenerativeUI key={reset} node={node} onAction={(action) => {
        if (playing) return;
        if (action.type === "清空表单") setReset((current) => current + 1);
        setResult(action.type === "清空表单"
          ? { message: "表单已清空" }
          : { message: `已模拟执行：${action.type}`, input: action.$input });
      }} />}
      {result && <output className="grid gap-2 rounded-lg border border-border bg-card p-3 text-sm text-card-foreground">
        {result.message}
        {result.input !== undefined && <Json label="查看表单提交数据" value={JSON.stringify(result.input, null, 2)} />}
      </output>}
      <Json label="查看组件 JSON" value={JSON.stringify(node, null, 2)} />
    </div>
  );
}

function CatalogCase({ id }: { id: keyof typeof generativeCases }) {
  const scenario = generativeCases[id];
  return (
    <WorkConversationExample scenario="generative-ui" userPrompt={casePrompts[id]}>
      <StreamPreview steps={scenario.children.length}>
        {(step, playing) => <CaseFrame scenario={scenario} step={step} playing={playing} />}
      </StreamPreview>
    </WorkConversationExample>
  );
}

export default {
  id: "ai-generative-ui",
  title: "AI Element/GenerativeUI",
  component: GenerativeUI,
  tags: ["autodocs", "!dev"],
} satisfies Meta;

export const Preview: StoryObj = { name: "交互预览", render: () => <A2UIExample /> };

export const WorkExample: StoryObj = {
  name: "Work 对话示例",
  render: () => (
    <WorkConversationExample scenario="generative-ui">
      <A2UIExample />
    </WorkConversationExample>
  ),
};

export const CaseListing: StoryObj = { name: "河畔公寓", tags: ["dev"], render: () => <CatalogCase id="listing" /> };

export const CaseBooking: StoryObj = { name: "餐厅订位", tags: ["dev"], render: () => <CatalogCase id="booking" /> };

export const CaseOrder: StoryObj = { name: "订单跟踪", tags: ["dev"], render: () => <CatalogCase id="order" /> };

export const CaseFlight: StoryObj = { name: "航班动态", tags: ["dev"], render: () => <CatalogCase id="flight" /> };

export const CasePortfolio: StoryObj = { name: "投资组合", tags: ["dev"], render: () => <CatalogCase id="portfolio" /> };

export const CaseCreateEvent: StoryObj = { name: "创建日程", tags: ["dev"], render: () => <CatalogCase id="createEvent" /> };

export const CaseViewEvent: StoryObj = { name: "查看日程", tags: ["dev"], render: () => <CatalogCase id="viewEvent" /> };

export const CaseWeather: StoryObj = { name: "当前天气", tags: ["dev"], render: () => <CatalogCase id="weather" /> };

export const CaseRide: StoryObj = { name: "接驾状态", tags: ["dev"], render: () => <CatalogCase id="ride" /> };

export const CaseEmail: StoryObj = { name: "邮件草稿", tags: ["dev"], render: () => <CatalogCase id="email" /> };

export const CaseCart: StoryObj = { name: "购物车", tags: ["dev"], render: () => <CatalogCase id="cart" /> };

export const CasePlaylist: StoryObj = { name: "播放列表", tags: ["dev"], render: () => <CatalogCase id="playlist" /> };

export const CaseChannel: StoryObj = { name: "频道消息", tags: ["dev"], render: () => <CatalogCase id="channel" /> };

export const CaseReceipt: StoryObj = { name: "采购收据", tags: ["dev"], render: () => <CatalogCase id="receipt" /> };

export const CaseUsers: StoryObj = { name: "周活跃用户", tags: ["dev"], render: () => <CatalogCase id="users" /> };

export const CasePlayer: StoryObj = { name: "球员档案", tags: ["dev"], render: () => <CatalogCase id="player" /> };

export const CaseConference: StoryObj = { name: "会议议程", tags: ["dev"], render: () => <CatalogCase id="conference" /> };

export const CaseConfirm: StoryObj = { name: "操作确认", tags: ["dev"], render: () => <CatalogCase id="confirm" /> };

export const CaseResponse: StoryObj = { name: "响应时间", tags: ["dev"], render: () => <CatalogCase id="response" /> };

export const CaseTask: StoryObj = { name: "创建任务", tags: ["dev"], render: () => <CatalogCase id="task" /> };

export const CasePurchase: StoryObj = { name: "软件采购", tags: ["dev"], render: () => <CatalogCase id="purchase" /> };

export const CaseTickets: StoryObj = { name: "支持工单", tags: ["dev"], render: () => <CatalogCase id="tickets" /> };

function A2UICase({ index }: { index: number }) {
  const prompts = ["帮我安排一个周六上午的公园半日游。", "周五团建选陶艺还是攀岩？", "把这次版本发布的准备情况做成看板。"];
  return (
    <WorkConversationExample scenario="generative-ui" userPrompt={prompts[index]}>
      <A2UIExample index={index} />
    </WorkConversationExample>
  );
}

export const CaseWeekend: StoryObj = { name: "周末路线", tags: ["dev"], render: () => <A2UICase index={0} /> };

export const CaseComparison: StoryObj = { name: "方案对比", tags: ["dev"], render: () => <A2UICase index={1} /> };

export const CaseRelease: StoryObj = { name: "发布看板", tags: ["dev"], render: () => <A2UICase index={2} /> };

export const CaseChartTrends: StoryObj = { name: "图表 · 趋势", tags: ["dev"], render: () => <CatalogCase id="chartTrends" /> };

export const CaseChartBreakdown: StoryObj = { name: "图表 · 分布与转化", tags: ["dev"], render: () => <CatalogCase id="chartBreakdown" /> };

export const CaseChartCompare: StoryObj = { name: "图表 · 指标对比", tags: ["dev"], render: () => <CatalogCase id="chartCompare" /> };

export const CaseChartMarket: StoryObj = { name: "图表 · K 线与成交量", tags: ["dev"], render: () => <CatalogCase id="chartMarket" /> };

export const CaseExpense: StoryObj = { name: "表单 · 差旅报销", tags: ["dev"], render: () => <CatalogCase id="expense" /> };

export const CaseProjectIntake: StoryObj = { name: "表单 · 发布评审", tags: ["dev"], render: () => <CatalogCase id="projectIntake" /> };
