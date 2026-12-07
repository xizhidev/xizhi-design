import type { Meta, StoryObj } from '@storybook/react';
import { BorderBeam, Button } from '../src/index.js';

export default {
  id: 'ui-border-beam',
  title: '基础组件/BorderBeam',
  component: BorderBeam,
  tags: ['autodocs', '!dev'],
  argTypes: { trigger: { options: ['always', 'hover'] } },
} satisfies Meta<typeof BorderBeam>;

export const Default: StoryObj = {
  name: '持续流光',
  render: () => (
    <BorderBeam className="w-64 rounded-xl border bg-card p-5" color="var(--primary)" duration={4}>
      <p className="font-medium">准备生成项目摘要</p>
      <p className="mt-2 text-sm text-muted-foreground">从最近的项目资料开始。</p>
    </BorderBeam>
  ),
};

export const Hover: StoryObj = {
  name: '悬停或聚焦时显示',
  render: () => (
    <BorderBeam trigger="hover" color="#8b5cf6" borderWidth={3} size={24} className="rounded-xl border bg-card p-5">
      <Button variant="outline">查看推荐</Button>
    </BorderBeam>
  ),
};
