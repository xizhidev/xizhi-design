# Menu · 导航菜单

<!-- 由 bun scripts/generate-skill-component-reference.ts 生成。内容来源为 src/docs/components.ts。 -->

[返回组件索引](../components.md)

为站点提供导航链接和分组。

**关键 API**　使用 MenuLink 渲染直达链接，并通过 active 标记当前页。使用 MenuTrigger 和 MenuContent 展开分组链接。

先在宿主加载 `@xizhidev/design/styles.css` 和所选主题。用已安装版本的导出与类型确认示例，并按业务接入数据、回调和运行时。

```tsx
import { Menu, MenuList, MenuItem, MenuLink } from "@xizhidev/design";

export function Example() {
  return (
    <Menu><MenuList><MenuItem><MenuLink href="/">首页</MenuLink></MenuItem></MenuList></Menu>
  );
}
```

[Storybook · ui-navigation-menu](http://localhost:6007/?path=/docs/ui-navigation-menu--docs)
