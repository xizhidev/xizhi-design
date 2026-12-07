import type { Meta, StoryObj } from '@storybook/react';
import { Drawer, DrawerTrigger, Button, DrawerContent, DrawerHeader, DrawerTitle, DrawerDescription, DrawerFooter, DrawerClose } from "../src/index.js";

function Example() {
  return (
    <Drawer><DrawerTrigger render={<Button />}>打开抽屉</DrawerTrigger><DrawerContent><DrawerHeader><DrawerTitle>项目详情</DrawerTitle><DrawerDescription>在这里查看补充信息。</DrawerDescription></DrawerHeader><DrawerFooter><DrawerClose render={<Button variant="outline" />}>关闭</DrawerClose></DrawerFooter></DrawerContent></Drawer>
  );
}

export default {
  id: 'ui-drawer',
  title: '基础组件/Drawer',
  component: Drawer,
  argTypes: {
    swipeDirection: {
      description: '关闭抽屉时的滑动方向。',
      options: ['up', 'down', 'left', 'right'],
      table: { type: { summary: 'DrawerSwipeDirection' }, defaultValue: { summary: 'down' } },
    },
    modal: {
      description: '控制背景交互和焦点管理。',
      options: [true, false, 'trap-focus'],
      table: { type: { summary: 'boolean | "trap-focus"' }, defaultValue: { summary: 'true' } },
    },
    showSwipeHandle: {
      description: '显示拖动手柄。',
      options: [true, false],
      table: { type: { summary: 'boolean' }, defaultValue: { summary: 'false' } },
    },
  },
  tags: ['autodocs', '!dev'],
} satisfies Meta;

export const Default: StoryObj = { name: '默认', render: Example };

function SidePanelExample() {
  return (
    <Drawer.Side><Drawer.SideTrigger render={<Button />}>打开面板</Drawer.SideTrigger><Drawer.SideContent><Drawer.SideHeader><Drawer.SideTitle>项目设置</Drawer.SideTitle><Drawer.SideDescription>在这里管理项目选项。</Drawer.SideDescription></Drawer.SideHeader></Drawer.SideContent></Drawer.Side>
  );
}

export const SidePanel: StoryObj = { name: '侧边面板', render: SidePanelExample };
