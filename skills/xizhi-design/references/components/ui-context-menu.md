# ContextMenu · 上下文菜单

<!-- 由 bun scripts/generate-skill-component-reference.ts 生成。内容来源为 src/docs/components.ts。 -->

[返回组件索引](../components.md)

在目标区域提供右键菜单。

**关键 API**　通过 ContextMenuTrigger 标记目标区域，ContextMenuItem 定义操作。

先在宿主加载 `@xizhidev/design/styles.css` 和所选主题。用已安装版本的导出与类型确认示例，并按业务接入数据、回调和运行时。

```tsx
import { useState } from 'react';
import {
  ContextMenu, ContextMenuTrigger, ContextMenuContent, ContextMenuItem,
  ContextMenuCheckboxItem, ContextMenuLabel, ContextMenuSeparator, ContextMenuGroup,
  ContextMenuSub, ContextMenuSubTrigger, ContextMenuSubContent, ContextMenuShortcut,
} from '@xizhidev/design';

export function Example() {
  const [action, setAction] = useState('尚未选择操作');

  return (
    <div className="grid w-full max-w-sm gap-3">
      <ContextMenu>
        <ContextMenuTrigger className="rounded-lg border border-dashed bg-muted px-4 py-8 text-center">
          右键点击「设计规范.pdf」
        </ContextMenuTrigger>
        <ContextMenuContent className="min-w-44">
          <ContextMenuGroup>
            <ContextMenuLabel>文件操作</ContextMenuLabel>
            <ContextMenuItem onClick={() => setAction('打开文件')}>打开</ContextMenuItem>
            <ContextMenuItem onClick={() => setAction('复制文件')}>复制<ContextMenuShortcut>⌘C</ContextMenuShortcut></ContextMenuItem>
            <ContextMenuItem onClick={() => setAction('重命名文件')}>重命名</ContextMenuItem>
          </ContextMenuGroup>
          <ContextMenuSeparator />
          <ContextMenuSub>
            <ContextMenuSubTrigger>移动到</ContextMenuSubTrigger>
            <ContextMenuSubContent>
              <ContextMenuItem onClick={() => setAction('移到项目资料')}>项目资料</ContextMenuItem>
              <ContextMenuItem onClick={() => setAction('移到归档')}>归档</ContextMenuItem>
            </ContextMenuSubContent>
          </ContextMenuSub>
          <ContextMenuItem variant="destructive" onClick={() => setAction('移到废纸篓')}>移到废纸篓</ContextMenuItem>
        </ContextMenuContent>
      </ContextMenu>
      <p role="status" className="text-sm text-muted-foreground">{action}</p>
    </div>
  );
}
```

[Storybook · ui-context-menu](http://localhost:6007/?path=/docs/ui-context-menu--docs)
