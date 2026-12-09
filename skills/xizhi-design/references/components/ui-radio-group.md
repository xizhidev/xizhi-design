# RadioGroup · 单选组

<!-- 由 bun scripts/generate-skill-component-reference.ts 生成。内容来源为 src/docs/components.ts。 -->

[返回组件索引](../components.md)

从互斥选项中选择一项。

**关键 API**　由 RadioGroup 管理 value，RadioGroupItem 各自提供 value 和标签。

先在宿主加载 `@xizhidev/design/styles.css` 和所选主题。用已安装版本的导出与类型确认示例，并按业务接入数据、回调和运行时。

```tsx
import { RadioGroup, RadioGroupItem } from "@xizhidev/design";

export function Example() {
  return (
    <RadioGroup defaultValue="weekly" aria-label="通知频率"><label className="flex items-center gap-2"><RadioGroupItem value="weekly" />每周</label><label className="flex items-center gap-2"><RadioGroupItem value="monthly" />每月</label></RadioGroup>
  );
}
```

[Storybook · ui-radio-group](http://localhost:6007/?path=/docs/ui-radio-group--docs)
