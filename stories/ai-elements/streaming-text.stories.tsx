import { WorkConversationExample } from "./support/work-conversation-example.js";
import type { Meta, StoryObj } from "@storybook/react";
import { useEffect, useState } from "react";
import { StreamingText, countStreamingTokens } from "../../src/ai-elements/index.js";

function Example() {
  const segments = [{ text: "正在汇总项目更新，" }, { text: "本周设计已完成，" }, { text: "下一步是联调与验收。" }];
  const total = countStreamingTokens(segments);
  const [count, setCount] = useState(0);
  const playing = count < total;

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => setCount(count + 1), 120);
    return () => window.clearTimeout(timer);
  }, [count, playing]);

  return (
    <div className="grid w-full max-w-md gap-3">
      <StreamingText segments={segments} count={count} streaming={playing} />
      <button type="button" className="w-fit rounded-md border border-border px-3 py-1" onClick={() => setCount(0)}>重新播放</button>
    </div>
  );
}
export default {
  id: "ai-streaming-text",
  title: "AI Element/StreamingText",
  component: StreamingText,
  tags: ["autodocs", "!dev"],
} satisfies Meta;

export const Preview: StoryObj = { name: "交互预览", render: Example };

export const WorkExample: StoryObj = {
  name: "Work 对话示例",
  render: () => (
    <WorkConversationExample scenario="streaming-text">
      <Example />
    </WorkConversationExample>
  ),
};
