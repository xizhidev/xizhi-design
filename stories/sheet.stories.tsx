import type { Meta, StoryObj } from '@storybook/react';
import { Sheet, SheetTrigger, Button, SheetContent, SheetHeader, SheetTitle, SheetDescription } from "../src/index.js";

function Example() {
  return (
    <Sheet><SheetTrigger render={<Button />}>打开面板</SheetTrigger><SheetContent><SheetHeader><SheetTitle>项目设置</SheetTitle><SheetDescription>在这里管理项目选项。</SheetDescription></SheetHeader></SheetContent></Sheet>
  );
}

export default {
  id: 'ui-sheet',
  title: '基础组件/Sheet',
  component: Sheet,
  tags: ['autodocs', '!dev'],
} satisfies Meta;

export const Default: StoryObj = { name: '默认', render: Example };
