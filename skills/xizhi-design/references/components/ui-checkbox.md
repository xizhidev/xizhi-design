# Checkbox · 复选框

<!-- 由 bun scripts/generate-skill-component-reference.ts 生成。内容来源为 src/docs/components.ts。 -->

[返回组件索引](../components.md)

选择一个或多个互不冲突的选项。

**关键 API**　支持 checked、defaultChecked 和 onCheckedChange。请提供标签。

先在宿主加载 `@xizhidev/design/styles.css` 和所选主题。用已安装版本的导出与类型确认示例，并按业务接入数据、回调和运行时。

```tsx
import { Checkbox } from "@xizhidev/design";

export function Example() {
  return (
    <label className="flex items-center gap-2"><Checkbox defaultChecked /> 启用通知</label>
  );
}
```

[Storybook · ui-checkbox](http://localhost:6007/?path=/docs/ui-checkbox--docs)
