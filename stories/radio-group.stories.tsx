import type { Meta, StoryObj } from '@storybook/react';
import { RadioGroup, RadioGroupItem } from "../src/index.js";

function Example() {
  return (
    <RadioGroup defaultValue="weekly" aria-label="通知频率"><label className="flex items-center gap-2"><RadioGroupItem value="weekly" />每周</label><label className="flex items-center gap-2"><RadioGroupItem value="monthly" />每月</label></RadioGroup>
  );
}

export default {
  id: 'ui-radio-group',
  title: '基础组件/RadioGroup',
  component: RadioGroup,
  tags: ['autodocs', '!dev'],
} satisfies Meta;

export const Default: StoryObj = { name: '默认', render: Example };
