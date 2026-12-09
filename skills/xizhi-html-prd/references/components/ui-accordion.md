# Accordion · 折叠面板

<!-- 由 bun scripts/generate-skill-component-reference.ts 生成。内容来源为 src/docs/components.ts。 -->

[返回组件索引](../components.md)

分组展示可展开内容，也支持单独展开一块内容。

**关键 API**　多块内容使用 AccordionItem。单块内容使用 Accordion.Single、Accordion.SingleTrigger 和 Accordion.SingleContent。

先在宿主加载 `@xizhidev/design/styles.css` 和所选主题。用已安装版本的导出与类型确认示例，并按业务接入数据、回调和运行时。

```tsx
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@xizhidev/design";

export function Example() {
  return (
    <Accordion className="w-64"><AccordionItem value="details"><AccordionTrigger>项目详情</AccordionTrigger><AccordionContent>这里是项目说明。</AccordionContent></AccordionItem></Accordion>
  );
}
```

[Storybook · ui-accordion](http://localhost:6007/?path=/docs/ui-accordion--docs)
