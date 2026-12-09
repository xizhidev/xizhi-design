# Form · 表单

<!-- 由 bun scripts/generate-skill-component-reference.ts 生成。内容来源为 src/docs/components.ts。 -->

[返回组件索引](../components.md)

提供表单提交和验证的基础容器。

**关键 API**　使用原生表单事件或 onFormSubmit 处理提交，带 name 的输入可被收集。

先在宿主加载 `@xizhidev/design/styles.css` 和所选主题。用已安装版本的导出与类型确认示例，并按业务接入数据、回调和运行时。

```tsx
import { useId, useState } from 'react';
import { Form, Field, FieldLabel, FieldDescription, Input, Textarea, Button } from '@xizhidev/design';

export function Example() {
  const nameId = useId();
  const descriptionId = useId();
  const [saved, setSaved] = useState('');

  return (
    <Form
      className="grid w-full max-w-sm gap-5"
      onSubmit={(event) => {
        event.preventDefault();
        setSaved(String(new FormData(event.currentTarget).get('name') ?? ''));
      }}
    >
      <Field className="gap-2">
        <FieldLabel htmlFor={nameId}>名称</FieldLabel>
        <Input id={nameId} name="name" placeholder="输入项目名称" required />
        <FieldDescription>此名称将显示在项目列表中。</FieldDescription>
      </Field>
      <Field className="gap-2">
        <FieldLabel htmlFor={descriptionId}>说明</FieldLabel>
        <Textarea id={descriptionId} name="description" placeholder="填写项目简介（可选）" rows={3} />
      </Field>
      <div className="flex items-center gap-3 border-t border-border pt-4">
        <Button type="submit">保存</Button>
        <p role="status" className="text-sm text-muted-foreground">{saved && `已保存「${saved}」`}</p>
      </div>
    </Form>
  );
}
```

[Storybook · ui-form](http://localhost:6007/?path=/docs/ui-form--docs)
