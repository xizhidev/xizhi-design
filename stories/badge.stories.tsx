import type { Meta, StoryObj } from '@storybook/react';
import { Badge } from '../src/components/badge.js';

const meta = {
  id: 'ui-badge', title: '基础组件/Badge',
  component: Badge,
  tags: ['autodocs', '!dev'],
  parameters: {
    docs: {
      description: {
        component: '使用紧凑标签标记状态、类别或数量。',
      },
    },
  },
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: '默认',
  args: {
    children: '测试版',
  },
};

export const InSentence: Story = {
  name: '行内使用',
  args: { children: '测试版' },
  render: () => (
    <p className="text-sm text-foreground">
      运行时已连接 <Badge>本地</Badge>
    </p>
  ),
};

export const Variants: Story = {
  name: '分类与状态',
  args: { children: '内置' },
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <Badge>内置</Badge>
      <Badge variant="subtle">空间分析</Badge>
      <Badge variant="outline">已启用</Badge>
    </div>
  ),
};
