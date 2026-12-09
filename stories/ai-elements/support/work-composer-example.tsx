import { AssistantRuntimeProvider, MessagePrimitive, SimpleTextAttachmentAdapter, useLocalRuntime } from "@assistant-ui/react";
import { FileText } from "lucide-react";
import { useState } from "react";
import { Composer, MarkdownText, MicrophoneDictationAdapter, Thread, type ComposerProps } from "../../../src/ai-elements/index.js";
import { transcribeChinese } from "./whisper-dictation.js";

const workComposerAdapter = {
  async *run({ abortSignal }: { abortSignal: AbortSignal }) {
    let text = "";
    for (const part of ["已收到你的消息。", "\n\n- 正在整理会议纪要。", "\n- 已提取待办事项。"]) {
      await new Promise((resolve) => setTimeout(resolve, 320));
      if (abortSignal.aborted) return;
      text += part;
      yield { content: [{ type: "text" as const, text }] };
    }
  },
};

function WorkComposerResponse() {
  return <MessagePrimitive.Parts components={{ Text: MarkdownText }} />;
}

function WorkResponse() {
  return (
    <MessagePrimitive.Root data-role="assistant">
      <WorkComposerResponse />
    </MessagePrimitive.Root>
  );
}

const models = [
  { value: 'fast', label: '快速模型' },
  { value: 'deep', label: '深度推理' },
];

const suggestions = {
  '/': [{ id: 'summary', label: '总结', description: '生成一段摘要', insertText: '/总结 ' }],
  '@': [{ id: 'reviewer', label: '评审员', description: '提及协作者' }],
  '#': [{ id: 'notes', label: '项目纪要', description: '引用资料' }],
} satisfies ComposerProps['suggestions'];

const adapters = {
  attachments: new SimpleTextAttachmentAdapter(),
  dictation: MicrophoneDictationAdapter.isSupported()
    ? new MicrophoneDictationAdapter({ transcribe: transcribeChinese })
    : undefined,
};

const skills = [
  { name: "summary", description: "整理会议纪要", icon: FileText },
  { name: "tasks", description: "提取待办事项", icon: FileText },
  { name: "agenda", description: "准备会议议程", icon: FileText },
  { name: "compare", description: "对比多个方案", icon: FileText },
  { name: "draft", description: "起草项目文档", icon: FileText },
  { name: "feedback", description: "整理用户反馈", icon: FileText },
  { name: "handoff", description: "生成交接说明", icon: FileText },
  { name: "outline", description: "生成内容大纲", icon: FileText },
  { name: "plan", description: "拆解执行计划", icon: FileText },
  { name: "questions", description: "整理待确认的问题", icon: FileText },
  { name: "report", description: "生成进度报告", icon: FileText },
  { name: "review", description: "审阅文档", icon: FileText },
  { name: "risks", description: "识别项目风险", icon: FileText },
  { name: "search", description: "查找项目资料", icon: FileText },
  { name: "translate", description: "翻译选定内容", icon: FileText },
  { name: "weekly", description: "汇总每周进展", icon: FileText },
];

const layouts = [
  { id: "standard", label: "标准窗口", className: "h-80" },
  { id: "compact", label: "短窗口", className: "h-48" },
  { id: "top", label: "输入框靠顶部", className: "h-80 flex-col-reverse" },
];

export function WorkComposerExample({ showLayouts = false }: { showLayouts?: boolean }) {
  const runtime = useLocalRuntime(workComposerAdapter, { adapters });
  const [model, setModel] = useState("fast");
  const [layout, setLayout] = useState(layouts[0]);
  const [boundary, setBoundary] = useState<HTMLDivElement | null>(null);
  return (
    <AssistantRuntimeProvider runtime={runtime}>
      {showLayouts && (
        <div className="flex flex-wrap gap-2" role="group" aria-label="示例布局">
          {layouts.map((option) => (
            <button
              key={option.id}
              type="button"
              aria-pressed={layout.id === option.id}
              className="rounded-md border border-border px-2 py-1 text-sm aria-pressed:bg-accent aria-pressed:text-accent-foreground"
              onClick={() => setLayout(option)}
            >
              {option.label}
            </button>
          ))}
        </div>
      )}
      <Thread
        ref={setBoundary}
        className={layout.className}
        assistantMessage={WorkResponse}
        composer={
          <Composer
            placeholder="描述你的任务，或输入 / 查看技能"
            models={models}
            model={model}
            onModelChange={setModel}
            suggestions={suggestions}
            slashCommands={{
              commands: skills,
              collisionBoundary: showLayouts ? boundary ?? undefined : undefined,
            }}
          />
        }
      />
    </AssistantRuntimeProvider>
  );
}
