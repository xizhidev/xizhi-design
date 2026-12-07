import type { Meta, StoryObj } from '@storybook/react';
import { Label, Input } from "../src/index.js";

function Example() {
  return (
    <div className="grid gap-2"><Label htmlFor="label-example">邮箱</Label><Input id="label-example" type="email" /></div>
  );
}

export default {
  id: 'ui-label',
  title: '基础组件/Label',
  component: Label,
  tags: ['autodocs', '!dev'],
} satisfies Meta;

export const Default: StoryObj = { name: '默认', render: Example };
