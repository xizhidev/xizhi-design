import type { Meta, StoryObj } from '@storybook/react';
import { Progress } from '../src/index.js';

export default { id: 'ui-progress', title: '基础组件/Progress', component: Progress, tags: ['autodocs', '!dev'], parameters: { docs: { description: { component: '呈现有确定数值的任务进度。可设置 `value` 和 `max`。' } } } } satisfies Meta<typeof Progress>;

export const Default: StoryObj<typeof Progress> = {
  name: '默认',
  args: { value: 60, className: 'w-64', 'aria-label': '进度' },
};

export const Circular: StoryObj = {
  name: '环形进度',
  render: () => (
    <div className="flex items-center gap-4">
      <Progress.Circular value={25} aria-label="上传进度" />
      <Progress.Circular value={68} aria-label="处理进度" />
      <Progress.Circular value={100} aria-label="下载进度" />
    </div>
  ),
};
