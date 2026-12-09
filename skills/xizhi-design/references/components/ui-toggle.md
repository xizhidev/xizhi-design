# Toggle · 切换按钮

<!-- 由 bun scripts/generate-skill-component-reference.ts 生成。内容来源为 src/docs/components.ts。 -->

[返回组件索引](../components.md)

切换一个独立的按下状态，例如文字加粗。

**关键 API**　使用 pressed 和 onPressedChange 管理状态，或用 defaultPressed 设置初始值。

先在宿主加载 `@xizhidev/design/styles.css` 和所选主题。用已安装版本的导出与类型确认示例，并按业务接入数据、回调和运行时。

```tsx
import { useState } from 'react';
import { Toggle } from "@xizhidev/design";

export function Example() {
  const [bold, setBold] = useState(false);

  return (
    <div className="grid w-full max-w-sm gap-3">
      <Toggle variant="outline" className="justify-self-start" pressed={bold} onPressedChange={setBold}>
        粗体
      </Toggle>
      <p className={bold ? "font-bold" : "font-normal"}>点击「粗体」切换这段文字的字重。</p>
    </div>
  );
}
```

[Storybook · ui-toggle](http://localhost:6007/?path=/docs/ui-toggle--docs)
