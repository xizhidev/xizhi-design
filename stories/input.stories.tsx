/// <reference types="vite/client" />

import type { Meta, StoryObj } from '@storybook/react';
import { GradientSearchExample } from './gradient-search-example.js';
import gradientSearchSource from './gradient-search-example.tsx?raw';
import { Input } from '../src/components/input.js';

const meta = {
  id: 'ui-input',
  title: '基础组件/Input',
  component: Input,
  tags: ['autodocs', '!dev'],
  parameters: {
    docs: {
      description: {
        component: '悬停、按下、聚焦和校验错误通过边框颜色区分。可以点击输入框或用 Tab 键聚焦。',
      },
    },
  },
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: '默认',
  render: () => <div className="w-64 max-w-full"><Input aria-label="名称" placeholder="请输入名称" /></div>,
};

export const Disabled: Story = {
  name: '禁用状态',
  render: () => <div className="w-64 max-w-full"><Input aria-label="名称" value="示例名称" disabled /></div>,
};

export const GradientSearch: Story = {
  name: '带图标的渐变搜索框',
  render: () => <GradientSearchExample />,
  parameters: { docs: {
    source: { language: 'tsx', code: gradientSearchSource.replace('../src/components/input-group.js', '@xizhidev/design') },
    description: { story: '默认主题下，默认显示浅灰底和灰色图标；悬停、按下或用键盘聚焦后显示青紫描边。输入内容后可清空，清空后焦点回到搜索框。' },
  } },
};

export const Invalid: Story = {
  name: '错误状态',
  render: () => (
    <div className="w-64 max-w-full">
      <Input aria-label="名称" aria-invalid="true" defaultValue="示例名称" />
    </div>
  ),
};
