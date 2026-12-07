import type { Meta, StoryObj } from '@storybook/react';
import { Separator } from '../src/components/separator.js';

const meta = {
  id: 'ui-separator', title: '基础组件/Separator',
  component: Separator,
  tags: ['autodocs', '!dev'],
  parameters: {
    docs: {
      description: {
        component: '分隔内容，可横向或纵向使用。',
      },
    },
  },
} satisfies Meta<typeof Separator>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Horizontal: Story = {
  name: '横向',
  render: () => (
    <div className="w-72 space-y-3 text-sm">
      <p>上方内容</p>
      <Separator />
      <p>下方内容</p>
    </div>
  ),
};

export const Vertical: Story = {
  name: '纵向',
  render: () => (
    <div className="flex h-10 items-center gap-3 text-sm">
      <span>左侧</span>
      <Separator orientation="vertical" />
      <span>右侧</span>
    </div>
  ),
};
