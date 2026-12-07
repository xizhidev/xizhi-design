import type { Meta, StoryObj } from '@storybook/react';
import { TreemapChart } from '../../src/index.js';

const meta = {
  id: 'ui-chart-treemap',
  title: 'Chart/TreemapChart',
  component: TreemapChart,
  tags: ['autodocs', '!dev'],
  parameters: { layout: 'padded' },
  args: { title: '矩形树图', data: [{ label: "周一", value: 32, secondary: 12 }, { label: "周二", value: 51, secondary: 21 }, { label: "周三", value: 43, secondary: 28 }, { label: "周四", value: 64, secondary: 26 }] },
} satisfies Meta<typeof TreemapChart>;

export default meta;
export const Preview: StoryObj<typeof meta> = { name: '基础用法' };
