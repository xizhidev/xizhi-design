import type { Meta, StoryObj } from '@storybook/react';
import { Button } from '../src';

const meta = {
  title: '基础组件/按钮',
  component: Button,
  args: { children: '保存', variant: 'primary' },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;
export const Primary: Story = { name: '主按钮' };
export const Secondary: Story = { name: '次按钮', args: { children: '取消', variant: 'secondary' } };
export const Disabled: Story = { name: '禁用', args: { disabled: true } };
