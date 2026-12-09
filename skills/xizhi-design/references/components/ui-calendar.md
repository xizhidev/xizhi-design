# Calendar · 日历

<!-- 由 bun scripts/generate-skill-component-reference.ts 生成。内容来源为 src/docs/components.ts。 -->

[返回组件索引](../components.md)

展示日期网格，支持选中日期。

**关键 API**　mode="single" 用于单日期，selected 和 onSelect 用于受控选择。悬停已选日期时保留选中背景和高对比文字。

先在宿主加载 `@xizhidev/design/styles.css` 和所选主题。用已安装版本的导出与类型确认示例，并按业务接入数据、回调和运行时。

```tsx
import { useState } from 'react';
import { Calendar } from '@xizhidev/design';

export function Example() {
  const [date, setDate] = useState<Date | undefined>(undefined);
  return <Calendar mode="single" selected={date} onSelect={setDate} />;
}
```

[Storybook · ui-calendar](http://localhost:6007/?path=/docs/ui-calendar--docs)
