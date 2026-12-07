import type { Meta, StoryObj } from '@storybook/react';
import {
  Button,
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '../src/index.js';

const meta = {
  id: 'ui-tooltip', title: '基础组件/Tooltip',
  component: Tooltip,
  tags: ['autodocs', '!dev'],
  parameters: {
    docs: {
      description: {
        component: '在悬停或聚焦时提供补充说明。请在组件树中配置 `TooltipProvider`。',
      },
    },
  },
  decorators: [
    (Story) => (
      <TooltipProvider>
        <Story />
      </TooltipProvider>
    ),
  ],
} satisfies Meta<typeof Tooltip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Top: Story = {
  name: '顶部',
  render: () => (
    <Tooltip>
      <TooltipTrigger render={<Button variant="outline" />}>悬停查看</TooltipTrigger>
      <TooltipContent>快捷键 ⌘N</TooltipContent>
    </Tooltip>
  ),
};

export const Right: Story = {
  name: '右侧',
  render: () => (
    <Tooltip>
      <TooltipTrigger render={<Button variant="ghost" size="icon" />}>帮助</TooltipTrigger>
      <TooltipContent side="right">查看此控件的更多说明。</TooltipContent>
    </Tooltip>
  ),
};
