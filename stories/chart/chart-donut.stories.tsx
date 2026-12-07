import type { Meta, StoryObj } from '@storybook/react';
import { DonutChart } from '../../src/index.js';

const meta = {
  id: 'ui-chart-donut',
  title: 'Chart/DonutChart',
  component: DonutChart,
  tags: ['autodocs', '!dev'],
  parameters: { layout: 'padded' },
  args: { title: '环图', data: [{ label: "周一", value: 32, secondary: 12 }, { label: "周二", value: 51, secondary: 21 }, { label: "周三", value: 43, secondary: 28 }, { label: "周四", value: 64, secondary: 26 }] },
} satisfies Meta<typeof DonutChart>;

export default meta;
export const Preview: StoryObj<typeof meta> = { name: '基础用法' };
