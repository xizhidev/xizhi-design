import { useId, useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Form, Field, FieldLabel, FieldDescription, Input, Textarea, Button } from '../src/index.js';

function Example() {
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

export default {
  id: 'ui-form',
  title: '基础组件/Form',
  component: Form,
  tags: ['autodocs', '!dev'],
} satisfies Meta;

export const Default: StoryObj = { name: '项目表单', render: Example };
