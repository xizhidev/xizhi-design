import { WorkConversationExample } from "./support/work-conversation-example.js";
import { StreamPreview } from "./support/stream-preview.js";
import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { PanelsTopLeft } from "lucide-react";
import { Button, Skeleton } from "../../src/index.js";
import { RunActivity, ThinkingIndicator, WebPreview } from "../../src/ai-elements/index.js";

function Example() {
  return (
    <StreamPreview steps={3}>
      {(step, playing, cycle) => (
        <WebPreview url="https://example.com" title="项目周报" loading={playing}><article className="grid gap-3 p-5"><strong>项目周报</strong>{step >= 2 && <p>完成组件审查，下一步进行联调和验收。</p>}</article></WebPreview>
      )}
    </StreamPreview>
  );
}

export default {
  id: "ai-web-preview",
  title: "AI Element/WebPreview",
  component: WebPreview,
  tags: ["autodocs", "!dev"],
} satisfies Meta;

export const Preview: StoryObj = { name: "交互预览", render: Example };

export const WorkExample: StoryObj = {
  name: "Work 对话示例",
  render: () => (
    <WorkConversationExample scenario="web-preview">
      <Example />
    </WorkConversationExample>
  ),
};


export const BrowserActivity: StoryObj = {
  name: "会话中的浏览器活动",
  render: function BrowserActivityExample() {
    const [preview, setPreview] = useState(false);

    return (
      <div className="grid w-full max-w-xl gap-3 text-sm">
        <p>我会先核对组件文档，再确认按钮的提示文字。</p>
        <RunActivity status="complete" statusLabel="读取文件并运行检查"
          entries={[
            { id: "read", kind: "tool", label: "读取组件源码", content: "已读取消息操作组件。" },
            { id: "check", kind: "tool", label: "运行检查", content: "类型检查已通过。" },
          ]} />
        <article className="grid max-w-sm gap-3 rounded-xl border border-border bg-card p-3">
          <div className="flex items-center gap-2">
            <PanelsTopLeft aria-hidden="true" className="size-4 text-muted-foreground" />
            <div className="min-w-0 grow">
              <p className="font-medium">核对组件文档</p>
              <p className="text-xs text-muted-foreground">浏览器预览</p>
            </div>
            <Button size="xs" variant="outline" aria-expanded={preview} onClick={() => setPreview(!preview)}>
              {preview ? "收起页面" : "查看页面"}
            </Button>
          </div>
          {preview ? (
            <WebPreview url="https://example.com" title="组件文档" loading={false}>
              <div className="grid gap-2 p-4"><strong>消息操作</strong><p>已核对复制与反馈按钮的提示。</p></div>
            </WebPreview>
          ) : (
            <div aria-hidden="true" className="grid min-h-28 grid-cols-[4rem_1fr] overflow-hidden rounded-lg border border-border bg-background">
              <div className="grid content-start gap-2 border-r border-border p-2">
                <Skeleton className="h-2 w-full" /><Skeleton className="h-2 w-3/4" /><Skeleton className="h-2 w-4/5" />
              </div>
              <div className="grid content-start gap-2 p-3">
                <Skeleton className="h-3 w-24" /><Skeleton className="h-2 w-3/4" /><Skeleton className="h-8 w-full" />
              </div>
            </div>
          )}
        </article>
        <RunActivity status="complete" statusLabel="已使用浏览器"
          entries={[{ id: "browser", kind: "tool", label: "核对组件文档", content: "已打开文档并验证交互。" }]} />
        <ThinkingIndicator label="正在整理验证结果" />
      </div>
    );
  },
};
