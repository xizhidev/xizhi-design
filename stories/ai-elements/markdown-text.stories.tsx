import { WorkConversationExample } from "./support/work-conversation-example.js";
import { useEffect, useState } from "react";
import { Button } from "../../src/index.js";
import type { Meta, StoryObj } from "@storybook/react";
import { AssistantRuntimeProvider, MessagePrimitive, ThreadPrimitive, useLocalRuntime } from "@assistant-ui/react";
import { MarkdownText } from "../../src/ai-elements/index.js";

const adapter = {
  async run() {
    return { content: [{ type: "text" as const, text: "已收到消息。\n\n- 可以继续补充信息。" }] };
  },
};

function Response() {
  return <MessagePrimitive.Parts components={{ Text: MarkdownText }} />;
}

function Example() {
  const runtime = useLocalRuntime(adapter, {
    initialMessages: [{ role: "assistant", content: "**已完成**\n\n- 整理会议纪要\n- 提取待办事项" }],
  });
  return (
    <AssistantRuntimeProvider runtime={runtime}>
      <div className="grid w-full min-w-0 max-w-md gap-3">
        <ThreadPrimitive.Messages components={{ Message: Response }} />
      </div>
    </AssistantRuntimeProvider>
  );
}

export default {
  id: "ai-markdown-text",
  title: "AI Element/MarkdownText",
  component: MarkdownText,
  tags: ["autodocs", "!dev"],
} satisfies Meta;

export const Preview: StoryObj = { name: "交互预览", render: () => <Example /> };

const releaseReply = `## 支付接口灰度发布复盘

**结论：继续保持 10% 流量，暂缓扩大灰度。** 错误率已回到基线，但 P95 延迟仍高于放量门槛。

> 值班记录：14:07 切入灰度，14:12 触发延迟告警，14:20 错误率恢复。

### 指标与放量门槛

| 指标 | 基线 | 灰度 | 门槛 | 判定 |
| --- | ---: | ---: | ---: | --- |
| 支付错误率 | 0.12% | 0.16% | ≤ 0.30% | 通过 |
| P95 延迟 | 240 ms | 318 ms | ≤ 300 ms | **未通过** |
| 重复扣款 | 0 | 0 | 0 | 通过 |

错误率按同一观测窗口内的请求总量计算[^window]。

$$
r = \\frac{36}{22500} \\times 100\\% = 0.16\\%
$$

### 放量判断

~~~mermaid
flowchart TD
  A[保持 10% 灰度] --> B{连续 15 分钟达标？}
  B -->|是| C[扩大到 25%]
  B -->|否| D{达到回滚阈值？}
  D -->|是| E[切回稳定版本]
  D -->|否| F[继续观察并排查]
~~~

下面的 TypeScript 判定可用于值班脚本。回滚条件优先于放量条件。

~~~ts
type Metrics = { errorRate: number; p95Ms: number; stableMinutes: number };

function decide({ errorRate, p95Ms, stableMinutes }: Metrics) {
  if (errorRate >= 0.005 || p95Ms >= 500) return "rollback";
  if (errorRate <= 0.003 && p95Ms <= 300 && stableMinutes >= 15) {
    return "expand";
  }
  return "hold";
}
~~~

### 交接待办

- [x] 保存灰度前后的监控快照。
- [ ] 排查连接池等待时间。
  1. 对比新版和稳定版的连接池指标。
  2. 抽查延迟最高的支付请求。
- [ ] 下一次评估前确认回滚开关可用。

[^window]: 本例按 15 分钟窗口计算，使用 22,500 次请求和 36 次失败。`;

function ReplayableReleaseReply() {
  const runtime = useLocalRuntime(adapter);
  const [length, setLength] = useState(releaseReply.length);
  const [cancelled, setCancelled] = useState(false);
  const playing = length < releaseReply.length && !cancelled;

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setLength((previous) => Math.min(previous + 24, releaseReply.length));
    }, 75);
    return () => window.clearInterval(timer);
  }, [playing]);

  function replay() {
    setCancelled(false);
    setLength(0);
  }

  return (
    <AssistantRuntimeProvider runtime={runtime}>
      <div className="grid w-full min-w-0 gap-3">
        <div className="flex items-center gap-2">
          <Button size="sm" variant="outline" onClick={replay}>重新播放</Button>
          {playing && <Button size="sm" variant="ghost" onClick={() => setCancelled(true)}>停止播放</Button>}
        </div>
        <MarkdownText text={releaseReply.slice(0, length)}
          status={cancelled ? { type: "incomplete", reason: "cancelled" } : { type: playing ? "running" : "complete" }} />
      </div>
    </AssistantRuntimeProvider>
  );
}

export const WorkExample: StoryObj = {
  name: "Work 对话示例",
  render: () => (
    <WorkConversationExample scenario="markdown-text">
      <ReplayableReleaseReply />
    </WorkConversationExample>
  ),
};

const streamingChunks = [
  "## 发布检查\n\n备份已完成，本次发布将进行灰度验证。\n\n",
  "~~~ts\nconst enabled =",
  " true;\n~~~\n\n",
  "~~~mermaid\nflowchart LR\n  A[备份] --> B[验证]\n~~~\n\n",
  "$$\nx^2 + y^2 = z^2\n",
  "$$\n\n| 检查项 | 状态 |\n| --- | --- |\n| 灰度验证 | 完成 |\n",
];

function StreamingExample() {
  const [count, setCount] = useState(2);
  const [cancelled, setCancelled] = useState(false);
  const finished = count === streamingChunks.length;
  const runtime = useLocalRuntime(adapter);

  return (
    <AssistantRuntimeProvider runtime={runtime}>
      <div className="grid w-full max-w-xl gap-3">
        <div className="flex gap-2">
          <Button size="sm" onClick={() => setCount((value) => value + 1)} disabled={finished || cancelled}>追加一段</Button>
          <Button size="sm" variant="outline" onClick={() => setCancelled(true)} disabled={finished || cancelled}>停止</Button>
          <Button size="sm" variant="ghost" onClick={() => { setCancelled(false); setCount(2); }}>重置</Button>
        </div>
        <MarkdownText text={streamingChunks.slice(0, count).join("")} virtualize
          status={cancelled ? { type: "incomplete", reason: "cancelled" } : { type: finished ? "complete" : "running" }} />
      </div>
    </AssistantRuntimeProvider>
  );
}

export const Streaming: StoryObj = { name: "增量流式渲染", render: StreamingExample };
