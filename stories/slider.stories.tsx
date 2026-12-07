import type { Meta, StoryObj } from '@storybook/react';
import { Slider } from '../src/components/slider.js';

const meta = {
  id: 'ui-slider',
  title: '基础组件/Slider',
  component: Slider,
  tags: ['autodocs', '!dev'],
  args: { ariaLabel: '粗细', defaultValue: 3, min: 1, max: 12 },
  render: (args) => <div className="w-64 max-w-full"><Slider {...args} /></div>,
} satisfies Meta<typeof Slider>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: '默认',
};

export const Disabled: Story = {
  name: '禁用状态',
  args: { disabled: true },
};
