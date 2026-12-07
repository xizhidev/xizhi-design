import type { Meta, StoryObj } from '@storybook/react';
import { OverflowTitle } from '../../src/ai-elements/index.js';

const meta = {
  id: 'ai-overflow-title',
  title: 'AI Element/OverflowTitle',
  component: OverflowTitle,
  tags: ['autodocs', '!dev'],
} satisfies Meta;

export default meta;

export const Preview: StoryObj = {
  name: '悬停滚动',
  render: () => (
    <div className="grid w-56 max-w-full gap-2 rounded-lg border bg-card p-3 text-sm">
      <OverflowTitle>整理本周项目更新、评审反馈与上线前待确认的问题</OverflowTitle>
      <OverflowTitle>本周项目</OverflowTitle>
    </div>
  ),
};
