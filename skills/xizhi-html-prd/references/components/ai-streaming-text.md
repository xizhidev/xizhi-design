# AiStreamingText · 流式文本

<!-- 由 bun scripts/generate-skill-component-reference.ts 生成。内容来源为 src/docs/components.ts。 -->

[返回组件索引](../components.md)

逐段显示正在生成的内容，支持高亮最新内容和标记代码片段。

**关键 API**　segments 提供片段，count 控制已显示的词数，streaming 控制光标与高亮。

先在宿主加载 `@xizhidev/design/styles.css` 和所选主题。用已安装版本的导出与类型确认示例，并按业务接入数据、回调和运行时。

```tsx
import { useEffect, useState } from "react";
import { StreamingText, countStreamingTokens } from "@xizhidev/design/ai-elements";

export function Example() {
  const segments = [{ text: "正在汇总项目更新，" }, { text: "本周设计已完成，" }, { text: "下一步是联调与验收。" }];
  const total = countStreamingTokens(segments);
  const [count, setCount] = useState(0);
  const playing = count < total;

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => setCount(count + 1), 120);
    return () => window.clearTimeout(timer);
  }, [count, playing]);

  return (
    <div className="grid w-full max-w-md gap-3">
      <StreamingText segments={segments} count={count} streaming={playing} />
      <button type="button" className="w-fit rounded-md border border-border px-3 py-1" onClick={() => setCount(0)}>重新播放</button>
    </div>
  );
}
```

[Storybook · ai-streaming-text](http://localhost:6007/?path=/docs/ai-streaming-text--docs)
