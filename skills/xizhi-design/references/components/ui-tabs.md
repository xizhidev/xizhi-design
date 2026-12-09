# Tabs · 标签页

<!-- 由 bun scripts/generate-skill-component-reference.ts 生成。内容来源为 src/docs/components.ts。 -->

[返回组件索引](../components.md)

在同一位置切换相关内容。

**关键 API**　由父组件管理当前项，为 TabsTrigger 传入 active 和 onClick。

先在宿主加载 `@xizhidev/design/styles.css` 和所选主题。用已安装版本的导出与类型确认示例，并按业务接入数据、回调和运行时。

```tsx
import { useState } from 'react';
import { Tabs, TabsTrigger } from '@xizhidev/design';

export function Example() {
  const [tab, setTab] = useState('general');
  return (
    <div className="space-y-3">
      <Tabs>
        <TabsTrigger active={tab === "general"} onClick={() => setTab("general")}>通用</TabsTrigger>
        <TabsTrigger active={tab === "advanced"} onClick={() => setTab("advanced")}>高级</TabsTrigger>
      </Tabs>
      <p>{tab === "general" ? "管理基本设置。" : "管理高级选项。"}</p>
    </div>
  );
}
```

[Storybook · ui-tabs](http://localhost:6007/?path=/docs/ui-tabs--docs)
