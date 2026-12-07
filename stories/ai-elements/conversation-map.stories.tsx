import { WorkConversationExample } from "./support/work-conversation-example.js";
import type { Meta, StoryObj } from "@storybook/react";
import { useEffect, useRef, useState } from "react";
import { ConversationMap } from "../../src/ai-elements/index.js";

const turns = [
  { id: "agenda", title: "帮我列一份项目启动会议程。", preview: "先确认项目目标和分工，再讨论里程碑，最后预留提问时间。" },
  { id: "risks", title: "这次上线有哪些风险？", preview: "重点关注接口联调、数据迁移和回滚演练。每项风险都应指定负责人和检查日期。" },
  { id: "follow-up", title: "把上面的结论整理成待办。", preview: "周三前确认接口清单，周四完成迁移演练，周五汇总验收结果。" },
];

function Example({ bookmarks = false }: { bookmarks?: boolean }) {
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>(() => bookmarks ? [turns[1].id] : []);
  const viewport = useRef<HTMLDivElement>(null);
  const [activeId, setActiveId] = useState(turns[0].id);
  const [visibleIds, setVisibleIds] = useState<string[]>([turns[0].id]);

  function updatePosition() {
    const container = viewport.current;
    if (!container) return;

    const bounds = container.getBoundingClientRect();
    const visible = Array.from(container.querySelectorAll<HTMLElement>("[data-turn-id]"))
      .filter((element) => {
        const turn = element.getBoundingClientRect();
        return turn.bottom > bounds.top + 1 && turn.top < bounds.bottom - 1;
      })
      .map((element) => element.dataset.turnId ?? "");
    setVisibleIds(visible);
    if (visible[0]) setActiveId(visible[0]);
  }

  function jumpToTurn(id: string) {
    const container = viewport.current;
    const target = Array.from(container?.querySelectorAll<HTMLElement>("[data-turn-id]") ?? [])
      .find((element) => element.dataset.turnId === id);
    if (!container || !target) return;
    container.scrollTo({
      top: container.scrollTop + target.getBoundingClientRect().top - container.getBoundingClientRect().top - container.clientTop,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  }

  useEffect(updatePosition, []);

  return (
    <div className="grid w-full min-w-0 grid-cols-[1.5rem_minmax(0,1fr)] items-center gap-3 rounded-xl border border-border p-3">
      <ConversationMap entries={turns} activeId={activeId} visibleIds={visibleIds} onSelect={jumpToTurn} side="right"
        bookmarkedIds={bookmarkedIds}
        onBookmarkChange={bookmarks ? (id, saved) => setBookmarkedIds((current) =>
          saved ? [...new Set([...current, id])] : current.filter((item) => item !== id)) : undefined} />
      <div ref={viewport} onScroll={updatePosition} tabIndex={0} role="region" aria-label="会话消息"
        className="h-64 min-w-0 overflow-y-auto">
        {turns.map(({ id, title, preview }) => (
          <section key={id} data-turn-id={id} aria-label={title} className="grid content-start gap-3 px-2 py-4 last:min-h-full">
            <div className="work-example-bubble justify-self-end">{title}</div>
            <div>{preview}</div>
          </section>
        ))}
      </div>
    </div>
  );
}
export default {
  id: "ai-conversation-map",
  title: "AI Element/ConversationMap",
  component: ConversationMap,
  tags: ["autodocs", "!dev"],
} satisfies Meta;

export const Preview: StoryObj = { name: "交互预览", render: Example };

export const WorkExample: StoryObj = {
  name: "Work 对话示例",
  render: () => (
    <WorkConversationExample scenario="conversation-map">
      <Example bookmarks />
    </WorkConversationExample>
  ),
};

export const Bookmarks: StoryObj = { name: "收藏会话轮次", render: () => <Example bookmarks /> };
