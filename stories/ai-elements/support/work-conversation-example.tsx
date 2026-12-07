import { ArrowUp, Bot, ChevronDown, Plus } from "lucide-react";
import type { ReactNode } from "react";
import { workScenarios, type WorkScenarioName } from "./work-scenarios.js";
import "./work-conversation-example.css";

const placement = {
  actions: "回复下方",
  commands: "输入框上方",
  composer: "会话底部",
  error: "用户消息下方",
  execution: "执行过程",
  navigation: "消息区侧边",
  pair: "对话消息",
  queue: "输入框上方",
  reply: "回复正文",
  thread: "完整会话",
  timeline: "消息之间",
  toolbar: "输入框工具栏",
  user: "用户消息",
};

export function WorkAssistant({ status }: { status?: string }) {
  return (
    <div className="work-example-assistant">
      <Bot size={28} aria-hidden="true" />
      <span>助手</span>
      {status && <span className="work-example-status">{status}</span>}
    </div>
  );
}

function ComposerContext({ tools, draft }: { tools?: ReactNode; draft?: string }) {
  return (
    <div className="work-example-composer">
      <div className={draft ? undefined : "work-example-placeholder"}>{draft ?? "描述你的任务。"}</div>
      <div className="work-example-toolbar">
        <span className="work-example-add" aria-hidden="true"><Plus size={17} /></span>
        <div className="work-example-model">
          {tools ?? <span>快速模式 <ChevronDown size={13} aria-hidden="true" /></span>}
        </div>
        <span className="work-example-send" aria-hidden="true"><ArrowUp size={16} /></span>
      </div>
    </div>
  );
}

export function WorkConversationExample({ scenario, children, userPrompt, composer }: {
  scenario: WorkScenarioName;
  userPrompt?: string;
  composer?: ReactNode;
  children: ReactNode;
}) {
  const { slot, prompt = "", description } = workScenarios[scenario];
  const displayedPrompt = userPrompt ?? prompt;
  const fullConversation = slot === "thread" || slot === "composer" || slot === "navigation";

  return (
    <div className="work-example">
      <header className="work-example-caption">
        <strong>{placement[slot]}</strong>
        <span>{description}</span>
      </header>
      {fullConversation ? (
        <div className="work-example-full">
          {children}
        </div>
      ) : (
        <>
          <div className="work-example-messages">
            {(slot === "timeline" || slot === "error") && (
              <>
                <WorkAssistant />
                <div>{slot === "timeline" ? "昨天的项目记录已整理好。" : "可以继续查找之前的会议记录。"}</div>
              </>
            )}
            {slot === "timeline" && children}
            {displayedPrompt && (
              <div className="work-example-user">
                {scenario === "attachment" && <div>{children}</div>}
                <div className="work-example-bubble">{scenario === "directive-text" ? children : displayedPrompt}</div>
                {slot === "error" && <div>{children}</div>}
              </div>
            )}
            {slot !== "error" && slot !== "timeline" && <WorkAssistant status={slot === "queue" ? "正在整理资料" : undefined} />}
            {slot === "timeline" && (
              <>
                <WorkAssistant />
                <div>今天可以继续补充实施进度。</div>
              </>
            )}
            {slot === "execution" && (
              <details className="work-example-execution" open>
                <summary>查看执行过程</summary>
                <div>{children}</div>
              </details>
            )}
            {(slot === "reply" || slot === "pair") && <div className="work-example-result">{children}</div>}
            {slot === "actions" && (
              <div className="work-example-result">
                <div>会议决定下周进行联调。请在周五前确认负责人并整理待办。</div>
                {children}
              </div>
            )}
            {(slot === "toolbar" || slot === "commands") && <div>准备好后，可以在下方继续提问。</div>}
          </div>
          <div className="work-example-footer">
            {(slot === "queue" || slot === "commands") && <div>{children}</div>}
            {composer ?? <ComposerContext tools={slot === "toolbar" ? children : undefined} draft={slot === "commands" ? "/" : undefined} />}
          </div>
        </>
      )}
    </div>
  );
}
