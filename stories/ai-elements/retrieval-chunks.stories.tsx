import { WorkConversationExample } from "./support/work-conversation-example.js";
import { StreamPreview } from "./support/stream-preview.js";
import type { Meta, StoryObj } from "@storybook/react";
import { RetrievalChunks } from "../../src/ai-elements/index.js";

function Example() {
  return (
    <StreamPreview steps={3}>
      {(step, playing, cycle) => (
        <RetrievalChunks query="查找联调计划" chunks={[{ title: '项目计划', text: '周二完成联调环境准备。', score: 0.97 }, { title: '测试清单', text: '覆盖键盘、主题和窄屏。', score: 0.89 }, { title: '发布记录', text: '交付前核对构建产物。', score: 0.82 }]} visibleCount={step} searching={playing} />
      )}
    </StreamPreview>
  );
}

export default {
  id: "ai-retrieval-chunks",
  title: "AI Element/RetrievalChunks",
  component: RetrievalChunks,
  tags: ["autodocs", "!dev"],
} satisfies Meta;

export const Preview: StoryObj = { name: "交互预览", render: Example };

export const WorkExample: StoryObj = {
  name: "Work 对话示例",
  render: () => (
    <WorkConversationExample scenario="retrieval-chunks">
      <Example />
    </WorkConversationExample>
  ),
};
