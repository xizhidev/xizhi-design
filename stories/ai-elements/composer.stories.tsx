import { transcribeChinese } from "./support/whisper-dictation.js";
import { WorkConversationExample } from "./support/work-conversation-example.js";
import { useEffect, useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { AssistantRuntimeProvider, MessagePrimitive, SimpleTextAttachmentAdapter, ThreadPrimitive, useLocalRuntime, type DictationAdapter } from "@assistant-ui/react";
import { Composer, MicrophoneDictationAdapter, MarkdownText, Thread, type ComposerProps } from "../../src/ai-elements/index.js";

const adapter = {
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

function Response() {
  return <MessagePrimitive.Parts components={{ Text: MarkdownText }} />;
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

function ModelComposer({ placeholder }: { placeholder: string }) {
  const [model, setModel] = useState('fast');
  return <Composer placeholder={placeholder} models={models} model={model} onModelChange={setModel} suggestions={suggestions} />;
}

function Example() {
  const runtime = useLocalRuntime(adapter, { adapters });
  return (
    <AssistantRuntimeProvider runtime={runtime}>
      <div className="grid w-full max-w-md gap-3">
        <ModelComposer placeholder="输入消息，试试 /、@、#" />
      <ThreadPrimitive.Messages components={{ Message: Response }} />
      </div>
    </AssistantRuntimeProvider>
  );
}

function WorkResponse() {
  return (
    <MessagePrimitive.Root data-role="assistant">
      <Response />
    </MessagePrimitive.Root>
  );
}

function WorkComposerExample() {
  const runtime = useLocalRuntime(adapter, { adapters });
  return (
    <AssistantRuntimeProvider runtime={runtime}>
      <Thread
        className="h-80"
        assistantMessage={WorkResponse}
        composer={<ModelComposer placeholder="描述你的任务，或输入 /、@、#" />}
      />
    </AssistantRuntimeProvider>
  );
}

export default {
  id: "ai-composer",
  title: "AI Element/Composer",
  component: Composer,
  tags: ["autodocs", "!dev"],
} satisfies Meta;

export const Preview: StoryObj = { name: "交互预览", render: Example };

const demoDictation: DictationAdapter = {
  listen() {
    const listeners = new Set<(result: DictationAdapter.Result) => void>();
    const session: DictationAdapter.Session = {
      status: { type: 'running' },
      async stop() {
        for (const listener of listeners) listener({ transcript: '请帮我整理会议纪要。' });
        session.status = { type: 'ended', reason: 'stopped' };
      },
      cancel() { session.status = { type: 'ended', reason: 'cancelled' }; },
      onSpeech(listener) {
        listeners.add(listener);
        return () => { listeners.delete(listener); };
      },
      onSpeechStart: () => () => {},
      onSpeechEnd: () => () => {},
    };
    return session;
  },
};

function DictationExample() {
  const runtime = useLocalRuntime(adapter, { adapters: { dictation: demoDictation } });
  return (
    <AssistantRuntimeProvider runtime={runtime}>
      <div className="grid w-full max-w-md gap-3">
        <p className="text-sm text-muted-foreground">点击麦克风开始模拟听写，再点停止将示例文字写入草稿。</p>
        <Composer showAddButton={false} placeholder="试试开始和停止听写" />
      </div>
    </AssistantRuntimeProvider>
  );
}

export const Dictation: StoryObj = { name: "模拟听写", render: DictationExample };

function LocalDictationExample() {
  const [microphone, setMicrophone] = useState<{ track: MediaStreamTrack; state: MediaStreamTrackState }>();
  const [peak, setPeak] = useState(0);
  const [dictation] = useState(() => new MicrophoneDictationAdapter({
    transcribe: transcribeChinese,
    onMicrophoneChange(track) {
      if (track.readyState === 'live') setPeak(0);
      setMicrophone({ track, state: track.readyState });
    },
  }));
  useEffect(() => {
    if (microphone?.state !== 'live') return;
    const audio = new AudioContext();
    const source = audio.createMediaStreamSource(new MediaStream([microphone.track]));
    const analyser = audio.createAnalyser();
    const samples = new Float32Array(analyser.fftSize);
    source.connect(analyser);
    const timer = setInterval(() => {
      analyser.getFloatTimeDomainData(samples);
      const amplitude = Math.round(Math.max(...samples.map(Math.abs)) * 100);
      setPeak((previous) => Math.max(previous, amplitude));
    }, 100);
    return () => {
      clearInterval(timer);
      source.disconnect();
      void audio.close();
    };
  }, [microphone]);
  const supported = MicrophoneDictationAdapter.isSupported();
  const runtime = useLocalRuntime(adapter, { adapters: { dictation: supported ? dictation : undefined } });
  return (
    <AssistantRuntimeProvider runtime={runtime}>
      <div className="grid w-full max-w-md gap-3">
        <p role="status" className="text-sm text-muted-foreground">
          {supported
            ? microphone?.state === 'live' ? '麦克风采集中' : microphone?.state === 'ended' ? '麦克风已释放' : '点击麦克风开始，停止后在本机转写。首次使用需要下载模型。'
            : '当前浏览器无法访问录音接口。'}
        </p>
        {microphone && <p className="text-xs text-muted-foreground">{microphone.track.label} · 输入峰值 {peak}%</p>}
        <Composer showAddButton={false} placeholder="说话后检查转写结果" />
      </div>
    </AssistantRuntimeProvider>
  );
}

export const LocalDictation: StoryObj = { name: "本地麦克风听写", render: LocalDictationExample };

export const WorkExample: StoryObj = {
  name: "Work 对话示例",
  render: () => (
    <WorkConversationExample scenario="composer">
      <WorkComposerExample />
    </WorkConversationExample>
  ),
};
