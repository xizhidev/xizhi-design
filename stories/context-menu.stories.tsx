import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import {
  ContextMenu, ContextMenuTrigger, ContextMenuContent, ContextMenuItem,
  ContextMenuCheckboxItem, ContextMenuLabel, ContextMenuSeparator, ContextMenuGroup,
  ContextMenuSub, ContextMenuSubTrigger, ContextMenuSubContent, ContextMenuShortcut,
} from '../src/index.js';

function FileExample() {
  const [action, setAction] = useState('尚未选择操作');

  return (
    <div className="grid w-full max-w-sm gap-3">
      <ContextMenu>
        <ContextMenuTrigger className="rounded-lg border border-dashed bg-muted px-4 py-8 text-center">
          右键点击「设计规范.pdf」
        </ContextMenuTrigger>
        <ContextMenuContent className="min-w-44">
          <ContextMenuGroup>
            <ContextMenuLabel>文件操作</ContextMenuLabel>
            <ContextMenuItem onClick={() => setAction('打开文件')}>打开</ContextMenuItem>
            <ContextMenuItem onClick={() => setAction('复制文件')}>复制<ContextMenuShortcut>⌘C</ContextMenuShortcut></ContextMenuItem>
            <ContextMenuItem onClick={() => setAction('重命名文件')}>重命名</ContextMenuItem>
          </ContextMenuGroup>
          <ContextMenuSeparator />
          <ContextMenuSub>
            <ContextMenuSubTrigger>移动到</ContextMenuSubTrigger>
            <ContextMenuSubContent>
              <ContextMenuItem onClick={() => setAction('移到项目资料')}>项目资料</ContextMenuItem>
              <ContextMenuItem onClick={() => setAction('移到归档')}>归档</ContextMenuItem>
            </ContextMenuSubContent>
          </ContextMenuSub>
          <ContextMenuItem variant="destructive" onClick={() => setAction('移到废纸篓')}>移到废纸篓</ContextMenuItem>
        </ContextMenuContent>
      </ContextMenu>
      <p role="status" className="text-sm text-muted-foreground">{action}</p>
    </div>
  );
}

function ViewExample() {
  const [showGrid, setShowGrid] = useState(false);

  return (
    <ContextMenu>
      <ContextMenuTrigger className="grid min-h-28 w-full max-w-sm place-items-center rounded-lg border p-4">
        {showGrid ? '网格已开启' : '右键点击调整视图'}
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuCheckboxItem checked={showGrid} onCheckedChange={setShowGrid}>显示网格</ContextMenuCheckboxItem>
      </ContextMenuContent>
    </ContextMenu>
  );
}

export default {
  id: 'ui-context-menu',
  title: '基础组件/ContextMenu',
  component: ContextMenu,
  tags: ['autodocs', '!dev'],
} satisfies Meta;

export const File: StoryObj = { name: '文件操作与子菜单', render: FileExample };
export const View: StoryObj = { name: '可勾选的视图菜单', render: ViewExample };
