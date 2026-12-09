# AiScoreBreakdown · 评分明细

<!-- 由 bun scripts/generate-skill-component-reference.ts 生成。内容来源为 src/docs/components.ts。 -->

[返回组件索引](../components.md)

按维度展示评分和总分。

**关键 API**　预览演示逐步更新数据或状态，点击「重新播放」可重新观察。实际应用由宿主传入增量结果。

先在宿主加载 `@xizhidev/design/styles.css` 和所选主题。用已安装版本的导出与类型确认示例，并按业务接入数据、回调和运行时。

```tsx
import { ScoreBreakdown } from "@xizhidev/design/ai-elements";

export function Example() {
  return (
    <ScoreBreakdown title="质量评估" total={86} items={[{ label: "清晰度", score: 42 }, { label: "完整度", score: 44 }]} />
  );
}
```

[Storybook · ai-score-breakdown](http://localhost:6007/?path=/docs/ai-score-breakdown--docs)
