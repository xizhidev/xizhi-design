import { useState } from 'react';
import { Upload } from 'lucide-react';
import type { Meta, StoryObj } from '@storybook/react';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  Button, Input, Label, Textarea,
} from '../src/index.js';

import { AgentPackageUploadExample } from './agent-package-upload-example.js';
import agentPackageUploadSource from './agent-package-upload-example.tsx?raw';
import { McpJsonDialogExample } from './mcp-json-dialog-example.js';
import mcpJsonSource from './mcp-json-dialog-example.tsx?raw';

import { SkillDetailDialogExample } from './skill-detail-dialog-example.js';
import skillDetailSource from './skill-detail-dialog-example.tsx?raw';

import { McpToolsDialogExample } from './mcp-tools-dialog-example.js';
import mcpToolsSource from './mcp-tools-dialog-example.tsx?raw';

import { McpManualDialogExample } from './mcp-manual-dialog-example.js';
import mcpManualSource from './mcp-manual-dialog-example.tsx?raw';

const meta = {
  id: 'ui-dialog', title: '基础组件/Dialog',
  component: Dialog,
  tags: ['autodocs', '!dev'],
  parameters: {
    docs: {
      description: {
        component: '请使用 `DialogTrigger` 打开对话框，并通过 `DialogTitle` 提供可访问名称。',
      },
    },
  },
} satisfies Meta<typeof Dialog>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Basic: Story = {
  name: '基础用法',
  render: () => (
    <Dialog>
      <DialogTrigger render={<Button variant="outline" />}>打开对话框</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>确认操作</DialogTitle>
          <DialogDescription>
            确认后将提交本次更改。
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose render={<Button size="sm" variant="outline" />}>取消</DialogClose>
          <DialogClose render={<Button size="sm" />}>确认</DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
};

function EmptyTrashConfirmation() {
  const [open, setOpen] = useState(false);
  const [emptied, setEmptied] = useState(false);

  return (
    <Dialog.Confirm open={open} onOpenChange={setOpen}>
      <Dialog.ConfirmTrigger render={<Button size="sm" variant="outline" />}>
        清空回收站
      </Dialog.ConfirmTrigger>
      {emptied && <p role="status" className="mt-2 text-sm">已模拟清空回收站。</p>}
      <Dialog.ConfirmContent>
        <Dialog.ConfirmHeader>
          <Dialog.ConfirmTitle>永久清空回收站？</Dialog.ConfirmTitle>
          <Dialog.ConfirmDescription>
            回收站中的所有文件都将被永久删除，且无法恢复。
          </Dialog.ConfirmDescription>
        </Dialog.ConfirmHeader>
        <Dialog.ConfirmFooter className="py-2">
          <Dialog.ConfirmCancel size="sm">取消</Dialog.ConfirmCancel>
          <Dialog.ConfirmAction size="sm" variant="destructiveSolid" onClick={() => {
            setEmptied(true);
            setOpen(false);
          }}>
            永久清空
          </Dialog.ConfirmAction>
        </Dialog.ConfirmFooter>
      </Dialog.ConfirmContent>
    </Dialog.Confirm>
  );
}

export const Confirmation: StoryObj = {
  name: '不可逆操作确认',
  render: () => <EmptyTrashConfirmation />,
};

function SkillFormDialog() {
  const [open, setOpen] = useState(false);
  const [savedName, setSavedName] = useState('');
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={<Button />}>上传技能</DialogTrigger>
      {savedName && <p role="status">已保存技能草稿「{savedName}」</p>}
      <DialogContent size="wide">
        <DialogHeader className="pr-8">
          <DialogTitle className="flex items-center gap-2 text-lg">
            <Upload size={18} aria-hidden="true" />上传技能
          </DialogTitle>
          <DialogDescription>填写技能说明并选择要上传的文件。</DialogDescription>
        </DialogHeader>
        <form className="grid gap-4" onSubmit={(event) => {
          event.preventDefault();
          setSavedName(String(new FormData(event.currentTarget).get('name')));
          setOpen(false);
        }}>
          <div className="grid gap-4 border-t border-border pt-4 sm:grid-cols-2">
            <Label className="grid gap-2">英文名称<Input name="name" required placeholder="例如 city-search" /></Label>
            <Label className="grid gap-2">展示名称<Input name="label" required placeholder="例如 城市搜索" /></Label>
            <Label className="grid gap-2">图标<Input name="icon" type="file" accept="image/png,image/jpeg" /></Label>
            <Label className="grid gap-2">技能文件<Input name="file" type="file" accept=".zip,.md" required /></Label>
            <Label className="grid gap-2 sm:col-span-2">描述<Textarea name="description" rows={3} placeholder="介绍这个技能" /></Label>
          </div>
          <DialogFooter align="center">
            <DialogClose render={<Button type="button" size="sm" variant="outline" />}>取消</DialogClose>
            <Button type="submit" size="sm">保存草稿</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export const CustomForm: Story = {
  name: '自定义标题与表单 · 页脚居中',
  render: () => <SkillFormDialog />,
};

export const PackageUpload: Story = {
  name: '安装包上传 · 固定头尾',
  render: () => <AgentPackageUploadExample />,
  parameters: {
    docs: {
      source: {
        code: agentPackageUploadSource.replace('../src/index.js', '@xizhidev/design'),
      },
    },
  },
};

export const McpJson: Story = {
  name: 'MCP JSON 配置 · 语法高亮编辑',
  render: () => <McpJsonDialogExample />,
  parameters: {
    docs: {
      source: { code: mcpJsonSource.replace('../src/index.js', '@xizhidev/design') },
    },
  },
};

export const SkillDetail: Story = {
  name: '技能详情 · 固定头尾',
  render: () => <SkillDetailDialogExample />,
  parameters: {
    docs: {
      source: { code: skillDetailSource.replace('../src/index.js', '@xizhidev/design') },
    },
  },
};

export const McpTools: Story = {
  name: 'MCP 工具详情 · 工具开关',
  render: () => <McpToolsDialogExample />,
  parameters: {
    docs: {
      source: { code: mcpToolsSource.replace('../src/index.js', '@xizhidev/design') },
    },
  },
};

export const McpManual: Story = {
  name: '手动配置 MCP · 表单与图标上传',
  render: () => <McpManualDialogExample />,
  parameters: {
    docs: {
      source: { code: mcpManualSource.replace('../src/index.js', '@xizhidev/design') },
    },
  },
};
