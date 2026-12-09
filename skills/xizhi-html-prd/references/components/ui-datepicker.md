# DatePicker · 日期选择器

<!-- 由 bun scripts/generate-skill-component-reference.ts 生成。内容来源为 src/docs/components.ts。 -->

[返回组件索引](../components.md)

通过日历输入一个日期。

**关键 API**　value 使用 YYYY-MM-DD 格式，onValueChange 接收新值。可设置 placeholder、ariaLabel 和 disabled。

先在宿主加载 `@xizhidev/design/styles.css` 和所选主题。用已安装版本的导出与类型确认示例，并按业务接入数据、回调和运行时。

```tsx
import { useState } from 'react';
import { DatePicker } from '@xizhidev/design';

export function Example() {
  const [value, setValue] = useState('');
  return <DatePicker value={value} onValueChange={setValue} ariaLabel="开始日期" />;
}
```

[Storybook · ui-datepicker](http://localhost:6007/?path=/docs/ui-datepicker--docs)
