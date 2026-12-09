# Popover · 气泡面板

<!-- 由 bun scripts/generate-skill-component-reference.ts 生成。内容来源为 src/docs/components.ts。 -->

[返回组件索引](../components.md)

在触发元素附近显示补充内容，可用于点击操作或悬停预览。

**关键 API**　通过 PopoverTrigger 关联触发器，在 PopoverContent 中放置内容。 悬停预览使用 Popover.Hover 系列。简短说明使用 Popover.Tooltip、TooltipTrigger 和 TooltipContent，并在外层挂载 Popover.TooltipProvider。

先在宿主加载 `@xizhidev/design/styles.css` 和所选主题。用已安装版本的导出与类型确认示例，并按业务接入数据、回调和运行时。

```tsx
import { Button, Popover, PopoverTrigger, PopoverContent } from '@xizhidev/design';

export function Example() {
  return (
    <Popover>
      <PopoverTrigger render={<Button />}>查看详情</PopoverTrigger>
      <PopoverContent>补充说明</PopoverContent>
    </Popover>
  );
}
```

[Storybook · ui-popover](http://localhost:6007/?path=/docs/ui-popover--docs)
