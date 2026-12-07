import type { Meta, StoryObj } from '@storybook/react';
import { Bell, CircleAlert, CircleCheck, Info, TriangleAlert } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '../src/components/alert.js';

const examples = {
  default: { Icon: Bell, title: '显示设置', description: '可以在设置中调整页面布局。' },
  success: { Icon: CircleCheck, title: '设置已保存', description: '更改将在下次运行时生效。' },
  warning: { Icon: TriangleAlert, title: '存储空间不足', description: '请清理旧文件，避免上传中断。' },
  info: { Icon: Info, title: '计划维护', description: '服务将在今晚 23:00 进行维护。' },
  destructive: { Icon: CircleAlert, title: '构建失败', description: '请查看构建日志并重试。' },
};

const meta = {
  id: 'ui-alert', title: '基础组件/Alert',
  component: Alert,
  tags: ['autodocs', '!dev'],
  args: { variant: 'default' },
  argTypes: {
    variant: {
      control: 'select',
      options: Object.keys(examples),
      description: '提示状态，决定背景、边框和图标的配色。',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: 'default' },
      },
    },
  },
  parameters: {
    docs: {
      description: {
        component: '在内容中显示普通提示、成功、警告、信息或错误。可组合 `AlertTitle` 和 `AlertDescription`，并按需传入图标。',
      },
    },
  },
  render: ({ variant, ...args }) => {
    const { Icon, title, description } = examples[variant ?? 'default'];

    return (
      <Alert className="max-w-md" {...args} variant={variant}>
        <Icon aria-hidden />
        <AlertTitle>{title}</AlertTitle>
        <AlertDescription>{description}</AlertDescription>
      </Alert>
    );
  },
} satisfies Meta<typeof Alert>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { name: '默认' };
export const Success: Story = { name: '成功', args: { variant: 'success' } };
export const Warning: Story = { name: '警告', args: { variant: 'warning' } };
export const InfoNotice: Story = { name: '信息', args: { variant: 'info' } };
export const Destructive: Story = { name: '危险状态', args: { variant: 'destructive' } };
