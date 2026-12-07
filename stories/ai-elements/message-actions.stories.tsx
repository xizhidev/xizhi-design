import { WorkConversationExample } from "./support/work-conversation-example.js";
import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { MessageActions } from "../../src/ai-elements/index.js";
import { Button, Textarea } from "../../src/index.js";

function Example({ showMoreActions = false }: { showMoreActions?: boolean } = {}) {
  const [copied, setCopied] = useState(false);
  const [reaction, setReaction] = useState<"up" | "down" | null>(null);
  const [result, setResult] = useState("");
  return (
    <div>
      <MessageActions
        copied={copied}
        reaction={reaction}
        onCopy={() => setCopied(true)}
        onReactionChange={setReaction}
        {...(showMoreActions && {
          timestampLabel: "21:55",
          onReadAloud: () => setResult("已触发朗读"),
          onShare: () => setResult("已触发分享"),
          onBranch: () => setResult("已触发创建对话分支"),
        })}
      />
      {result && <p role="status" className="mt-2 text-xs text-muted-foreground">{result}</p>}
    </div>
  );
}
export default {
  id: "ai-message-actions",
  title: "AI Element/MessageActions",
  component: MessageActions,
  tags: ["autodocs", "!dev"],
} satisfies Meta;

export const Preview: StoryObj = { name: "交互预览", render: Example };

export const FullActions: StoryObj = {
  name: "可选操作与时间",
  render: () => <Example showMoreActions />,
};

function UserMessageExample({ editable = false }: { editable?: boolean } = {}) {
  const [message, setMessage] = useState("帮我总结一下会议的结论。");
  const [draft, setDraft] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);

  async function copyMessage() {
    setCopyError(false);
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
    } catch {
      setCopied(false);
      setCopyError(true);
    }
  }

  return (
    <div className="group/message flex w-full max-w-xl flex-col items-end gap-1">
      {draft === null ? (
        <>
          <p data-slot="thread-user-bubble" className="max-w-[85%] whitespace-pre-wrap rounded-2xl px-4 py-2 text-sm">{message}</p>
          <MessageActions
            variant="user"
            copied={copied}
            onCopy={copyMessage}
            onEdit={editable ? () => setDraft(message) : undefined}
            timestampLabel={editable ? "21:58" : undefined}
          />
          {copyError && <p role="status" className="text-xs text-muted-foreground">无法访问剪贴板</p>}
        </>
      ) : (
        <form className="w-full rounded-2xl bg-muted p-3" onSubmit={(event) => {
          event.preventDefault();
          if (!draft.trim()) return;
          setMessage(draft);
          setCopied(false);
          setCopyError(false);
          setDraft(null);
        }}>
          <Textarea
            autoFocus
            aria-label="编辑消息内容"
            className="block resize-none border-0 bg-transparent p-0 pe-3 shadow-none [scrollbar-gutter:stable] focus-visible:outline-none focus-visible:ring-0"
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
          />
          <div className="mt-2 flex justify-end gap-2">
            <Button type="button" size="sm" variant="outline" onClick={() => setDraft(null)}>取消</Button>
            <Button type="submit" size="sm" disabled={!draft.trim()}>发送</Button>
          </div>
        </form>
      )}
    </div>
  );
}

export const UserMessage: StoryObj = {
  name: "用户消息",
  render: () => <UserMessageExample />,
};

export const EditableUserMessage: StoryObj = {
  name: "用户消息编辑与时间",
  render: () => <UserMessageExample editable />,
};

export const WorkExample: StoryObj = {
  name: "Work 对话示例",
  render: () => (
    <WorkConversationExample scenario="message-actions">
      <Example />
    </WorkConversationExample>
  ),
};
