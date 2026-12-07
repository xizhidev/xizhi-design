import type { Meta, StoryObj } from '@storybook/react';
import { Field, FieldLabel, Input, FieldDescription } from "../src/index.js";

function Example() {
  return (
    <Field className="w-64"><FieldLabel htmlFor="project-name">项目名称</FieldLabel><Input id="project-name" /><FieldDescription>用于团队内识别此项目。</FieldDescription></Field>
  );
}

export default {
  id: 'ui-field',
  title: '基础组件/Field',
  component: Field,
  tags: ['autodocs', '!dev'],
} satisfies Meta;

export const Default: StoryObj = { name: '默认', render: Example };
