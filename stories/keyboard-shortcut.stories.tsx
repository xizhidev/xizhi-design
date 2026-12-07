import type { Meta, StoryObj } from '@storybook/react';
import { KeyboardShortcut } from '../src/components/keyboard-shortcut.js';

const meta = {
  id: 'ui-keyboardshortcut', title: '基础组件/KeyboardShortcut',
  component: KeyboardShortcut,
  tags: ['autodocs', '!dev'],
  parameters: {
    docs: {
      description: {
        component: '按平台显示 ⌘ 或 Ctrl 等快捷键。主色背景可选 `on-primary`。',
      },
    },
  },
} satisfies Meta<typeof KeyboardShortcut>;

export default meta;
type Story = StoryObj<typeof meta>;

export const NewTask: Story = {
  name: '新建任务',
  args: {
    keys: ['mod', 'n'],
    size: 'sm',
  },
};

export const OnPrimary: Story = {
  name: '主色背景',
  args: {
    keys: ['mod', 'shift', 'p'],
    variant: 'on-primary',
    size: 'md',
  },
  decorators: [
    (Story) => (
      <div className="rounded-md bg-primary px-4 py-3">
        <Story />
      </div>
    ),
  ],
};

export const Large: Story = {
  name: '大尺寸',
  args: {
    keys: ['mod', 'k'],
    size: 'lg',
  },
};
