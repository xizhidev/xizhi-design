# ToggleGroup · 切换按钮组

<!-- 由 bun scripts/generate-skill-component-reference.ts 生成。内容来源为 src/docs/components.ts。 -->

[返回组件索引](../components.md)

将相互关联的切换按钮组成工具栏，例如选择文字对齐方式。

**关键 API**　使用 value 和 onValueChange 管理按下项。默认单选；开启 multiple 后可同时选择多项。方向键用于在按钮间移动焦点。

先在宿主加载 `@xizhidev/design/styles.css` 和所选主题。用已安装版本的导出与类型确认示例，并按业务接入数据、回调和运行时。

```tsx
import { useState } from 'react';
import { ToggleGroup, ToggleGroupItem } from "@xizhidev/design";

const alignments = [
  { value: 'left', label: '左对齐', className: 'text-left' },
  { value: 'center', label: '居中', className: 'text-center' },
  { value: 'right', label: '右对齐', className: 'text-right' },
];

export function Example() {
  const [value, setValue] = useState<string[]>(['left']);
  const alignment = alignments.find((option) => option.value === value[0]) ?? alignments[0];

  return (
    <div className="grid w-full max-w-sm gap-3">
      <ToggleGroup
        variant="outline"
        aria-label="文字对齐"
        value={value}
        onValueChange={(next) => { if (next.length > 0) setValue(next); }}
      >
        {alignments.map(({ value, label }) => (
          <ToggleGroupItem key={value} value={value}>{label}</ToggleGroupItem>
        ))}
      </ToggleGroup>
      <p className={`rounded-md border border-border p-3 ${alignment.className}`}>
        这段文字会跟随工具栏切换对齐方式。
      </p>
    </div>
  );
}
```

[Storybook · ui-toggle-group](http://localhost:6007/?path=/docs/ui-toggle-group--docs)
