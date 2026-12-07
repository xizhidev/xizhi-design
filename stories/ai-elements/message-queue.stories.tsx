import { WorkConversationExample } from "./support/work-conversation-example.js";
import { StreamPreview } from "./support/stream-preview.js";
import type { Meta, StoryObj } from "@storybook/react";
import { Fragment, useState } from "react";
import { MessageQueue } from "../../src/ai-elements/index.js";
import { Button, Textarea } from "../../src/index.js";

const history = [
  { text: "下周联调要准备哪些材料？", reply: "需要准备接口清单、联调测试账号和回滚说明。" },
  { text: "会议里已经确定了哪些负责人？", reply: "前端负责验证关键流程，后端负责准备测试环境。" },
];

const currentRequest = { text: "请基于项目资料整理会议纪要。", reply: "已整理会议纪要，记录了联调时间和各项分工。" };
const followUps = [
  { id: "conclusions", text: "提取关键结论", reply: "下周开始联调，周五前完成环境和账号准备。" },
  { id: "sources", text: "检查引用来源", reply: "已核对会议记录和项目资料清单。" },
  { id: "tasks", text: "生成待办清单", reply: "已列出测试环境、测试账号和回滚说明三个待办。" },
];

function Example() {
  return (
    <StreamPreview steps={3}>
      {(step) => (
        <MessageQueue running="整理会议纪要" queued={followUps.slice(0, step)} />
      )}
    </StreamPreview>
  );
}

export default {
  id: "ai-message-queue",
  title: "AI Element/MessageQueue",
  component: MessageQueue,
  tags: ["autodocs", "!dev"],
} satisfies Meta;

export const Preview: StoryObj = { name: "交互预览", render: Example };

function QueueConversation() {
  const [finished, setFinished] = useState(history);
  const [running, setRunning] = useState<typeof currentRequest | undefined>(currentRequest);
  const [queued, setQueued] = useState(followUps);
  const [editing, setEditing] = useState<{ id: string; text: string } | null>(null);

  function prioritize(id: string) {
    setQueued((items) => {
      const selected = items.find((item) => item.id === id);
      return selected ? [selected, ...items.filter((item) => item.id !== id)] : items;
    });
  }

  function saveEdit() {
    if (!editing?.text.trim()) return;
    setQueued((items) => items.map((item) => item.id === editing.id
      ? { ...item, text: editing.text.trim() }
      : item));
    setEditing(null);
  }

  function sendNow(id: string) {
    const message = queued.find((item) => item.id === id);
    if (!message) return;
    if (running) setFinished([...finished, { ...running, reply: "当前回复已停止，开始处理刚发送的消息。" }]);
    setQueued(queued.filter((item) => item.id !== id));
    setRunning(message);
    if (editing?.id === id) setEditing(null);
  }

  function finishReply() {
    if (!running) return;
    setFinished([...finished, running]);
    setRunning(queued[0]);
    setQueued(queued.slice(1));
    if (editing?.id === queued[0]?.id) setEditing(null);
  }

  function replay() {
    setFinished(history);
    setRunning(currentRequest);
    setQueued(followUps);
    setEditing(null);
  }

  return (
    <div className="grid w-full min-w-0 gap-3">
      <div role="group" aria-label="演示控制" className="flex flex-wrap items-center gap-2">
        <span className="text-xs text-muted-foreground">演示控制</span>
        <Button size="sm" variant="outline" onClick={finishReply} disabled={!running}>完成当前回复</Button>
        <Button size="sm" variant="ghost" onClick={replay}>重置演示</Button>
      </div>
      <WorkConversationExample
        scenario="message-queue"
        userPrompt={running?.text ?? ""}
        composer={editing && (
          <form className="work-example-composer" onSubmit={(event) => { event.preventDefault(); saveEdit(); }}>
            <div className="-mx-3 flex items-center justify-between gap-2 border-b border-border px-3 pb-2">
              <span className="text-sm font-medium">编辑待发送消息</span>
              <Button type="button" size="sm" variant="ghost" onClick={() => setEditing(null)}>取消</Button>
            </div>
            <Textarea autoFocus aria-label="待发送内容" value={editing.text}
              className="resize-none border-0 bg-transparent px-0 pe-3 focus-visible:ring-0 [scrollbar-gutter:stable]"
              onChange={(event) => setEditing({ ...editing, text: event.target.value })} />
            <div className="flex justify-end">
              <Button type="submit" size="sm" disabled={!editing.text.trim()}>保存修改</Button>
            </div>
          </form>
        )}
        previousMessages={finished.map(({ text, reply }, index) => (
          <Fragment key={index}>
            <div className="work-example-user"><p className="work-example-bubble">{text}</p></div>
            <p>{reply}</p>
          </Fragment>
        ))}
      >
        {running && (
          <MessageQueue
            className="max-w-none"
            running={running.text}
            queued={queued}
            onSendNow={sendNow}
            onPrioritize={prioritize}
            onEdit={(id) => setEditing(queued.find((item) => item.id === id) ?? null)}
            onCancel={(id) => {
              setQueued((items) => items.filter((item) => item.id !== id));
              if (editing?.id === id) setEditing(null);
            }}
          />
        )}
      </WorkConversationExample>
    </div>
  );
}

export const WorkExample: StoryObj = {
  name: "Work 对话示例",
  render: () => <QueueConversation />,
};
