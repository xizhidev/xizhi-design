# AiModelSelector · 模型选择

<!-- 由 bun scripts/generate-skill-component-reference.ts 生成。内容来源为 src/docs/components.ts。 -->

[返回组件索引](../components.md)

在输入框中搜索并切换模型，支持按提供方分组和调整可用的推理强度。

**关键 API**　value 和 onValueChange 用于受控选择，也可通过 defaultValue 设置初始模型。模型可通过 provider 分组，通过 efforts 提供推理强度。icon 可传入图标组件或品牌标识。variant 支持 outline、ghost、muted，输入栏示例使用 ghost。

先在宿主加载 `@xizhidev/design/styles.css` 和所选主题。用已安装版本的导出与类型确认示例，并按业务接入数据、回调和运行时。

```tsx
import { useState } from "react";
import { ModelSelector } from "@xizhidev/design/ai-elements";

const models = [
  { id: "quick", name: "快速模式", icon: <img src="https://www.local-model.cn/images/ririxinlogo.png" alt="" /> },
  { id: "deep", name: "推理模式", icon: <img src="https://www.deepseek.com/favicon.ico" alt="" /> },
];

export function Example() {
  const [model, setModel] = useState("quick");
  return (
    <ModelSelector
      models={models}
      value={model}
      onValueChange={setModel}
      variant="ghost"
      size="sm"
      align="end"
    />
  );
}
```

[Storybook · ai-model-selector](http://localhost:6007/?path=/docs/ai-model-selector--docs)
