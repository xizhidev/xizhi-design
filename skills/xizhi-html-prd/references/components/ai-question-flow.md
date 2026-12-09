# AiQuestionFlow · 问答流程

<!-- 由 bun scripts/generate-skill-component-reference.ts 生成。内容来源为 src/docs/components.ts。 -->

[返回组件索引](../components.md)

分步收集预设选项和自由文本。

**关键 API**　对需要自由文本的题设置 customOption。onComplete(answers, customAnswers) 的两个对象都按题目 ID 索引。返回上一步会恢复已确认的文本。使用 defaultCustomAnswers 初始化，使用 choiceCustomAnswers 恢复已提交回执。

先在宿主加载 `@xizhidev/design/styles.css` 和所选主题。用已安装版本的导出与类型确认示例，并按业务接入数据、回调和运行时。

```tsx
import { QuestionFlow } from "@xizhidev/design/ai-elements";

export function Example() {
  return (
    <QuestionFlow
      steps={[{ id: "format", question: "如何查看结果？", options: [{ id: "summary", label: "摘要" }], customOption: {} }]}
      onComplete={(answers, customAnswers) => console.log({ answers, customAnswers })}
    />
  );
}
```

[Storybook · ai-question-flow](http://localhost:6007/?path=/docs/ai-question-flow--docs)
