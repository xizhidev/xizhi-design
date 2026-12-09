# Field · 表单字段

<!-- 由 bun scripts/generate-skill-component-reference.ts 生成。内容来源为 src/docs/components.ts。 -->

[返回组件索引](../components.md)

将标签、输入控件、说明和错误组合在一起。

**关键 API**　用 FieldLabel 的 htmlFor 关联输入控件。

先在宿主加载 `@xizhidev/design/styles.css` 和所选主题。用已安装版本的导出与类型确认示例，并按业务接入数据、回调和运行时。

```tsx
import { Field, FieldLabel, Input, FieldDescription } from "@xizhidev/design";

export function Example() {
  return (
    <Field className="w-64"><FieldLabel htmlFor="project-name">项目名称</FieldLabel><Input id="project-name" /><FieldDescription>用于团队内识别此项目。</FieldDescription></Field>
  );
}
```

[Storybook · ui-field](http://localhost:6007/?path=/docs/ui-field--docs)
