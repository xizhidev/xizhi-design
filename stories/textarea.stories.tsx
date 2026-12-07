import type { Meta, StoryObj } from '@storybook/react';
import { Textarea } from '../src/components/textarea.js';

const meta = {
  id: 'ui-textarea',
  title: '基础组件/Textarea',
  component: Textarea,
  tags: ['autodocs', '!dev'],
} satisfies Meta<typeof Textarea>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: '默认',
  render: () => <div className="w-64 max-w-full"><Textarea aria-label="描述" placeholder="请输入描述" rows={4} /></div>,
};

export const Disabled: Story = {
  name: '禁用状态',
  render: () => <div className="w-64 max-w-full"><Textarea aria-label="描述" value="示例描述" rows={4} disabled /></div>,
};
