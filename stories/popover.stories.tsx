import type { Meta, StoryObj } from '@storybook/react';
import { Button, Popover, PopoverContent, PopoverTrigger } from '../src/index.js';

export default { id: 'ui-popover', title: '基础组件/Popover', component: Popover, tags: ['autodocs', '!dev'], parameters: { docs: { description: { component: '在触发元素旁显示补充内容，也可承载轻量操作。' } } } } satisfies Meta<typeof Popover>;

export const Default: StoryObj = {
  name: '默认',
  render: () => (
    <Popover>
      <PopoverTrigger render={<Button />}>打开</PopoverTrigger>
      <PopoverContent>面板内容</PopoverContent>
    </Popover>
  ),
};

export const Hover: StoryObj = {
  name: '悬停预览',
  render: () => (
    <Popover.Hover>
      <Popover.HoverTrigger render={<Button variant="outline" />}>查看作者</Popover.HoverTrigger>
      <Popover.HoverContent>负责维护组件文档。</Popover.HoverContent>
    </Popover.Hover>
  ),
};

export const Hint: StoryObj = {
  name: '工具提示',
  render: () => (
    <Popover.TooltipProvider>
      <Popover.Tooltip>
        <Popover.TooltipTrigger render={<Button variant="outline" />}>新建项目</Popover.TooltipTrigger>
        <Popover.TooltipContent>快捷键 ⌘N</Popover.TooltipContent>
      </Popover.Tooltip>
    </Popover.TooltipProvider>
  ),
};
