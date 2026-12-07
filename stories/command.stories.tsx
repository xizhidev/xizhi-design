import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Command, CommandInput, CommandList, CommandEmpty, CommandGroup, CommandItem } from '../src/index.js';

function Example() {
  const [action, setAction] = useState('');

  return (
    <div className="grid w-full max-w-sm gap-3">
      <Command label="项目操作" className="border shadow-sm">
        <CommandInput placeholder="搜索操作" />
        <CommandList>
          <CommandEmpty>没有匹配的操作</CommandEmpty>
          <CommandGroup heading="项目">
            <CommandItem onSelect={() => setAction('打开项目')}>打开项目</CommandItem>
            <CommandItem onSelect={() => setAction('新建文档')}>新建文档</CommandItem>
            <CommandItem onSelect={() => setAction('归档项目')}>归档项目</CommandItem>
          </CommandGroup>
        </CommandList>
      </Command>
      <p role="status" className="text-sm text-muted-foreground">{action && `已选择「${action}」`}</p>
    </div>
  );
}

export default {
  id: 'ui-command',
  title: '基础组件/Command',
  component: Command,
  tags: ['autodocs', '!dev'],
} satisfies Meta;

export const Default: StoryObj = { name: '搜索项目操作', render: Example };
