import type { Meta, StoryObj } from '@storybook/react';
import { Progress } from '../src/index.js';

export default { id: 'ui-progress', title: '基础组件/Progress', component: Progress, tags: ['autodocs', '!dev'], parameters: { docs: { description: { component: '呈现有确定数值的任务进度。可设置 `value` 和 `max`。' } } } } satisfies Meta<typeof Progress>;

export const Default: StoryObj<typeof Progress> = {
  name: '默认',
  args: { value: 60, className: 'w-64', 'aria-label': '进度' },
};
