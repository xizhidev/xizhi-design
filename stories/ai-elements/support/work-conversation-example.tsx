import { ArrowUp, ChevronDown, ChevronRight, Plus } from "lucide-react";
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
  queue: "输入框上方",
  reply: "回复正文",
  thread: "完整会话",
  timeline: "消息之间",
  toolbar: "输入框工具栏",
  user: "用户消息",
};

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

export function WorkConversationExample({ scenario, children, userPrompt, previousMessages, composer, executionDuration = "用时 1 分 34 秒" }: {
  scenario: WorkScenarioName;
  userPrompt?: string;
  previousMessages?: ReactNode;
  composer?: ReactNode;
  executionDuration?: string;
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
            {previousMessages}
            {(slot === "timeline" || slot === "error") && (
              <>
                <div>{slot === "timeline" ? "昨天的项目记录已整理好。" : "可以继续查找之前的会议记录。"}</div>
              </>
            )}
            {slot === "timeline" && children}
            {displayedPrompt && (
              <div className="work-example-user">
                <div className="work-example-bubble">{scenario === "directive-text" ? children : displayedPrompt}</div>
                {slot === "error" && <div>{children}</div>}
              </div>
            )}
            {slot === "timeline" && (
              <>
                <div>今天可以继续补充实施进度。</div>
              </>
            )}
            {slot === "execution" && (
              <details className="work-example-execution">
                <summary>
                  <span>{executionDuration}</span>
                  <ChevronRight size={14} aria-hidden="true" />
                  <span className="sr-only">查看执行过程</span>
                </summary>
                <div>{children}</div>
              </details>
            )}
            {slot === "reply" && <div className="work-example-result">{children}</div>}
            {slot === "actions" && (
              <div className="work-example-result group/message">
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
