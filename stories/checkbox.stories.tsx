import type { Meta, StoryObj } from '@storybook/react';
import { Checkbox } from "../src/index.js";

function Example() {
  return (
    <label className="flex items-center gap-2"><Checkbox defaultChecked /> 启用通知</label>
  );
}

export default {
  id: 'ui-checkbox',
  title: '基础组件/Checkbox',
  component: Checkbox,
  tags: ['autodocs', '!dev'],
} satisfies Meta;

export const Default: StoryObj = { name: '默认', render: Example };
