# AiComposer · 对话输入框

<!-- 由 bun scripts/generate-skill-component-reference.ts 生成。内容来源为 src/docs/components.ts。 -->

[返回组件索引](../components.md)

输入并发送消息，宿主提供会话运行时。

**关键 API**　用 AssistantRuntimeProvider 提供会话运行时。附件 adapter 或 addActions 启用加号菜单，听写 adapter 启用语音按钮。showAddButton 和 showVoiceButton 可分别设为 false 隐藏按钮。模型选择由 models、model 和 onModelChange 管理，位于语音和发送按钮左侧。MicrophoneDictationAdapter 使用麦克风录音，再点语音按钮会立即释放麦克风音轨，并调用宿主提供的 transcribe 生成草稿。Storybook 中文示例使用浏览器内的 Whisper，首次使用需要下载模型。宿主也可传入自己的听写 adapter。suggestions 提供 /、@、# 候选。 设置 slashCommands.commands 后，在输入框起始位置键入 / 可搜索技能。方向键切换，回车或点击将命令填入草稿，Esc 关闭菜单。onSelect 可接收选中的命令名，collisionBoundary 可限制浮层范围。

先在宿主加载 `@xizhidev/design/styles.css` 和所选主题。用已安装版本的导出与类型确认示例，并按业务接入数据、回调和运行时。

```tsx
import { AssistantRuntimeProvider, MessagePrimitive, ThreadPrimitive, useLocalRuntime } from "@assistant-ui/react";
import { FileText } from "lucide-react";
import { Composer, MarkdownText } from "@xizhidev/design/ai-elements";

const adapter = {
  async run() {
    return { content: [{ type: "text" as const, text: "已收到消息。\n\n- 可以继续补充信息。" }] };
  },
};

function Response() {
  return <MessagePrimitive.Parts components={{ Text: MarkdownText }} />;
}

export function Example() {
  const runtime = useLocalRuntime(adapter, {});
  return (
    <AssistantRuntimeProvider runtime={runtime}>
      <div className="grid w-full max-w-md gap-3">
        <Composer placeholder="输入 / 查看技能" slashCommands={{ commands: [{ name: "summary", description: "整理会议纪要", icon: FileText }] }} />
      <ThreadPrimitive.Messages components={{ Message: Response }} />
      </div>
    </AssistantRuntimeProvider>
  );
}
```

[Storybook · ai-composer](http://localhost:6007/?path=/docs/ai-composer--docs)
