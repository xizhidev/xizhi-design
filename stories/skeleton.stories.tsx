import type { Meta, StoryObj } from '@storybook/react';
import { Skeleton } from '../src/components/skeleton.js';

const meta = {
  id: 'ui-skeleton', title: '基础组件/Skeleton',
  component: Skeleton,
  tags: ['autodocs', '!dev'],
  parameters: {
    docs: {
      description: {
        component: '在数据加载时预留内容位置。',
      },
    },
  },
} satisfies Meta<typeof Skeleton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: '默认',
  parameters: { layout: 'padded' },
  render: () => (
    <div aria-label="正在加载项目" className="flex w-full max-w-sm items-center gap-4 rounded-lg border bg-card p-4">
      <Skeleton className="size-12 shrink-0 rounded-full" />
      <div className="flex-1 space-y-2">
        <Skeleton className="h-4 w-3/5" />
        <Skeleton className="h-3 w-4/5" />
      </div>
    </div>
  ),
};

export const CardPlaceholder: Story = {
  name: '卡片占位',
  render: () => (
    <div className="w-72 space-y-3 rounded-xl border border-border p-4">
      <Skeleton className="h-4 w-2/3" />
      <Skeleton className="h-3 w-full" />
      <Skeleton className="h-3 w-5/6" />
    </div>
  ),
};
