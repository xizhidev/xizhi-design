# Label · 字段标签

<!-- 由 bun scripts/generate-skill-component-reference.ts 生成。内容来源为 src/docs/components.ts。 -->

[返回组件索引](../components.md)

为输入控件提供可见名称。

**关键 API**　用 htmlFor 关联控件的 id。

先在宿主加载 `@xizhidev/design/styles.css` 和所选主题。用已安装版本的导出与类型确认示例，并按业务接入数据、回调和运行时。

```tsx
import { Label, Input } from "@xizhidev/design";

export function Example() {
  return (
    <div className="grid gap-2"><Label htmlFor="label-example">邮箱</Label><Input id="label-example" type="email" /></div>
  );
}
```

[Storybook · ui-label](http://localhost:6007/?path=/docs/ui-label--docs)
