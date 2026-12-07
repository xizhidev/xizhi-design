import type { Meta, StoryObj } from '@storybook/react';
import { Button } from '../src/components/button.js';
import { Toast } from '../src/index.js';
import { showDismissibleLoadingToast } from './support-loading-toast.js';

const meta = {
  id: 'ui-toast', title: '基础组件/Toast',
  component: Toast.Host,
  tags: ['autodocs', '!dev'],
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: '在应用根部挂载一次 `Toast.Host`，再用 `Toast.notify.success()` 或 `Toast.notify.error()` 发送轻提示。',
      },
    },
  },
} satisfies Meta<typeof Toast.Host>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Variants: Story = {
  name: '提示类型',
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Toast.Host position="top-center" richColors closeButton />
      <Button
        type="button"
        variant="outline"
        onClick={() => Toast.notify('设置已保存')}
      >
        默认
      </Button>
      <Button
        type="button"
        variant="outline"
        onClick={() => Toast.notify.success('协作偏好已重置')}
      >
        成功
      </Button>
      <Button
        type="button"
        variant="outline"
        onClick={() => Toast.notify.error('清除记忆失败')}
      >
        错误
      </Button>
      <Button
        type="button"
        variant="outline"
        onClick={() => Toast.notify.warning('记忆索引需要更新')}
      >
        警告
      </Button>
      <Button
        type="button"
        variant="outline"
        onClick={() => Toast.notify.info('正在重建搜索索引…')}
      >
        信息
      </Button>
      <Button
        type="button"
        variant="outline"
        onClick={() => showDismissibleLoadingToast('正在导入备份…', 'backup-import')}
      >
        加载中
      </Button>
    </div>
  ),
};

export const MemorySettingsExample: Story = {
  name: '设置场景',
  render: () => (
    <div className="max-w-sm space-y-3 rounded-lg border border-border bg-card p-4">
      <Toast.Host position="top-center" richColors closeButton />
      <p className="text-sm text-muted-foreground">
        设置操作完成后，以轻提示反馈结果。
      </p>
      <div className="flex flex-wrap gap-2">
        <Button
          type="button"
          size="sm"
          onClick={() => Toast.notify.success('搜索索引已重建，共 3 个文件')}
        >
          重建索引
        </Button>
        <Button
          type="button"
          size="sm"
          variant="outline"
          onClick={() => Toast.notify.success('工作手册已重置')}
        >
          重置手册
        </Button>
        <Button
          type="button"
          size="sm"
          variant="destructive"
          onClick={() => Toast.notify.success('记忆已清除')}
        >
          清除记忆
        </Button>
      </div>
    </div>
  ),
};

export const Custom: Story = {
  name: '自定义通知容器',
  render: () => (
    <>
      <Toast.CustomHost />
      <Button onClick={() => Toast.custom.add({ title: '已保存', description: '项目设置已更新。' })}>显示通知</Button>
    </>
  ),
};
