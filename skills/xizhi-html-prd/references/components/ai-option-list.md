# AiOptionList · 选项列表

<!-- 由 bun scripts/generate-skill-component-reference.ts 生成。内容来源为 src/docs/components.ts。 -->

[返回组件索引](../components.md)

在对话中展示可选操作，也可收集自由文本回答。

**关键 API**　传入 customOption 启用自由文本。onConfirm(ids, customText) 分别返回选项 ID 和去掉首尾空白的文本。多选中，非空文本占一个名额。通过 defaultCustomText 初始化输入，通过 choice 和 choiceCustomText 渲染已提交回执。

先在宿主加载 `@xizhidev/design/styles.css` 和所选主题。用已安装版本的导出与类型确认示例，并按业务接入数据、回调和运行时。

```tsx
import { OptionList } from "@xizhidev/design/ai-elements";

export function Example() {
  return (
    <OptionList
      options={[{ id: "report", label: "报告" }]}
      customOption={{ placeholder: "例如 CSV 文件" }}
      onConfirm={(ids, customText) => console.log({ ids, customText })}
    />
  );
}
```

[Storybook · ai-option-list](http://localhost:6007/?path=/docs/ai-option-list--docs)
