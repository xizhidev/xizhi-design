# TimePicker · 时间选择器

<!-- 由 bun scripts/generate-skill-component-reference.ts 生成。内容来源为 src/docs/components.ts。 -->

[返回组件索引](../components.md)

通过小时和分钟选择时间。

**关键 API**　使用 HH:mm 格式的 value，并通过 onValueChange 接收新值。

先在宿主加载 `@xizhidev/design/styles.css` 和所选主题。用已安装版本的导出与类型确认示例，并按业务接入数据、回调和运行时。

```tsx
import { useState } from 'react';
import { TimePicker } from '@xizhidev/design';

export function Example() {
  const [value, setValue] = useState('09:30');
  return <TimePicker value={value} onValueChange={setValue} ariaLabel="开始时间" />;
}
```

[Storybook · ui-timepicker](http://localhost:6007/?path=/docs/ui-timepicker--docs)
