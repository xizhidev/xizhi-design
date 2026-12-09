# Drawer · 抽屉

<!-- 由 bun scripts/generate-skill-component-reference.ts 生成。内容来源为 src/docs/components.ts。 -->

[返回组件索引](../components.md)

从页面边缘滑入补充内容。

**关键 API**　组合 DrawerTrigger、DrawerContent、DrawerTitle 和 DrawerClose。使用 Drawer.Side 及 SideTrigger、SideContent 等子组件显示侧边面板。

先在宿主加载 `@xizhidev/design/styles.css` 和所选主题。用已安装版本的导出与类型确认示例，并按业务接入数据、回调和运行时。

```tsx
import { Drawer, DrawerTrigger, Button, DrawerContent, DrawerHeader, DrawerTitle, DrawerDescription, DrawerFooter, DrawerClose } from "@xizhidev/design";

export function Example() {
  return (
    <Drawer><DrawerTrigger render={<Button />}>打开抽屉</DrawerTrigger><DrawerContent><DrawerHeader><DrawerTitle>项目详情</DrawerTitle><DrawerDescription>在这里查看补充信息。</DrawerDescription></DrawerHeader><DrawerFooter><DrawerClose render={<Button variant="outline" />}>关闭</DrawerClose></DrawerFooter></DrawerContent></Drawer>
  );
}
```

[Storybook · ui-drawer](http://localhost:6007/?path=/docs/ui-drawer--docs)
