import type { Meta, StoryObj } from '@storybook/react';
import { ScrollArea } from '../src/components/scroll-area.js';

const meta = {
  id: 'ui-scrollarea', title: '基础组件/ScrollArea',
  component: ScrollArea,
  tags: ['autodocs', '!dev'],
  parameters: {
    docs: {
      description: {
        component: '为溢出的内容提供可定制滚动条。',
      },
    },
  },
} satisfies Meta<typeof ScrollArea>;

export default meta;
type Story = StoryObj<typeof meta>;

const lines = Array.from({ length: 24 }, (_, i) => `第 ${i + 1} 条 · 项目记录`);

export const Vertical: Story = {
  name: '纵向',
  parameters: { layout: 'padded' },
  render: () => (
    <ScrollArea className="h-48 w-full max-w-lg rounded-lg border border-border bg-card">
      <div className="space-y-2 px-4 py-3">
        {lines.map((line) => (
          <p key={line} className="text-sm text-foreground">
            {line}
          </p>
        ))}
      </div>
    </ScrollArea>
  ),
};
