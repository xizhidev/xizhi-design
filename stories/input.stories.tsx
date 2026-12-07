import type { Meta, StoryObj } from '@storybook/react';
import { Input } from '../src';

const meta = {
  title: '基础组件/输入框',
  component: Input,
  args: { label: '项目名称', placeholder: '例如：读书清单' },
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = { name: '默认', args: { hint: '名称会显示在项目列表中。' } };
export const Invalid: Story = {
  name: '校验失败',
  args: { hint: '请输入项目名称。', 'aria-invalid': true },
};
