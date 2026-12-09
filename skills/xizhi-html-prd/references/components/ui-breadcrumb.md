# Breadcrumb · 面包屑

<!-- 由 bun scripts/generate-skill-component-reference.ts 生成。内容来源为 src/docs/components.ts。 -->

[返回组件索引](../components.md)

展示当前位置和上级路径。

**关键 API**　通过 BreadcrumbLink 提供链接，并用 BreadcrumbPage 标识当前页。

先在宿主加载 `@xizhidev/design/styles.css` 和所选主题。用已安装版本的导出与类型确认示例，并按业务接入数据、回调和运行时。

```tsx
import { Breadcrumb, BreadcrumbList, BreadcrumbItem, BreadcrumbLink, BreadcrumbSeparator, BreadcrumbPage } from "@xizhidev/design";

export function Example() {
  return (
    <Breadcrumb><BreadcrumbList><BreadcrumbItem><BreadcrumbLink href="/">首页</BreadcrumbLink></BreadcrumbItem><BreadcrumbSeparator /><BreadcrumbItem><BreadcrumbPage>项目</BreadcrumbPage></BreadcrumbItem></BreadcrumbList></Breadcrumb>
  );
}
```

[Storybook · ui-breadcrumb](http://localhost:6007/?path=/docs/ui-breadcrumb--docs)
