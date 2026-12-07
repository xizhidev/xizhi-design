import type { Meta, StoryObj } from '@storybook/react';
import { CandlestickChart } from '../../src/index.js';

const meta = {
  id: 'ui-chart-candlestick',
  title: 'Chart/CandlestickChart',
  component: CandlestickChart,
  tags: ['autodocs', '!dev'],
  parameters: { layout: 'padded' },
  args: { title: 'K 线图', data: [{ label: "周一", open: 18, high: 23, low: 16, close: 21 }, { label: "周二", open: 21, high: 24, low: 18, close: 19 }, { label: "周三", open: 19, high: 26, low: 18, close: 24 }] },
} satisfies Meta<typeof CandlestickChart>;

export default meta;
export const Preview: StoryObj<typeof meta> = { name: '基础用法' };
