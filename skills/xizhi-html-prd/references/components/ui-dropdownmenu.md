# DropdownMenu · 下拉菜单

<!-- 由 bun scripts/generate-skill-component-reference.ts 生成。内容来源为 src/docs/components.ts。 -->

[返回组件索引](../components.md)

用下拉菜单归拢相关操作，也可将多个菜单排成菜单栏。

**关键 API**　用 DropdownMenuTrigger 的 render 参数提供自定义触发元素。通过 DropdownMenuItem 的 onClick 处理操作。 通过 DropdownMenu.Bar 组合多个下拉菜单。多选查询模式用 DropdownMenuCheckboxItem；单值文件类型或排序也可以用 Select，放在命令菜单里时使用 DropdownMenuRadioGroup 和 DropdownMenuRadioItem。DropdownMenuContent 的 appearance="filled" 使用实底表示单选项的选中状态，颜色随主题变化。

先在宿主加载 `@xizhidev/design/styles.css` 和所选主题。用已安装版本的导出与类型确认示例，并按业务接入数据、回调和运行时。

```tsx
import { Button, DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from '@xizhidev/design';

export function Example() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button />}>更多操作</DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuItem>归档</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
```

[Storybook · ui-dropdownmenu](http://localhost:6007/?path=/docs/ui-dropdownmenu--docs)
