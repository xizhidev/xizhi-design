# Command · 命令列表

<!-- 由 bun scripts/generate-skill-component-reference.ts 生成。内容来源为 src/docs/components.ts。 -->

[返回组件索引](../components.md)

搜索并执行可用操作。

**关键 API**　CommandInput 用于筛选，通过 CommandItem 的 onSelect 执行操作。

先在宿主加载 `@xizhidev/design/styles.css` 和所选主题。用已安装版本的导出与类型确认示例，并按业务接入数据、回调和运行时。

```tsx
import { useState } from 'react';
import { Command, CommandInput, CommandList, CommandEmpty, CommandGroup, CommandItem } from '@xizhidev/design';

export function Example() {
  const [action, setAction] = useState('');

  return (
    <div className="grid w-full max-w-sm gap-3">
      <Command label="项目操作" className="border shadow-sm">
        <CommandInput placeholder="搜索操作" />
        <CommandList>
          <CommandEmpty>没有匹配的操作</CommandEmpty>
          <CommandGroup heading="项目">
            <CommandItem onSelect={() => setAction('打开项目')}>打开项目</CommandItem>
            <CommandItem onSelect={() => setAction('新建文档')}>新建文档</CommandItem>
            <CommandItem onSelect={() => setAction('归档项目')}>归档项目</CommandItem>
          </CommandGroup>
        </CommandList>
      </Command>
      <p role="status" className="text-sm text-muted-foreground">{action && `已选择「${action}」`}</p>
    </div>
  );
}
```

[Storybook · ui-command](http://localhost:6007/?path=/docs/ui-command--docs)
