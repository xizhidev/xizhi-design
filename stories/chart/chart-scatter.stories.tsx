import type { Meta, StoryObj } from '@storybook/react';
import { ScatterChart } from '../../src/index.js';

const meta = {
  id: 'ui-chart-scatter',
  title: 'Chart/ScatterChart',
  component: ScatterChart,
  tags: ['autodocs', '!dev'],
  parameters: { layout: 'padded' },
  args: { title: '散点图', data: [{ label: "周一", value: 32, secondary: 12 }, { label: "周二", value: 51, secondary: 21 }, { label: "周三", value: 43, secondary: 28 }, { label: "周四", value: 64, secondary: 26 }] },
} satisfies Meta<typeof ScatterChart>;

export default meta;
export const Preview: StoryObj<typeof meta> = { name: '基础用法' };
