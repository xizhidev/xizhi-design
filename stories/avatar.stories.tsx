import type { Meta, StoryObj } from '@storybook/react';
import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarImage,
} from '../src/components/avatar.js';

const meta = {
  id: 'ui-avatar', title: '基础组件/Avatar',
  component: Avatar,
  tags: ['autodocs', '!dev'],
  parameters: {
    docs: {
      description: {
        component: '显示用户头像、备用文字或状态徽标。使用 `AvatarGroup` 展示多位成员。',
      },
    },
  },
} satisfies Meta<typeof Avatar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const WithFallback: Story = {
  name: '备用头像',
  render: () => (
    <Avatar>
      <AvatarFallback>YW</AvatarFallback>
    </Avatar>
  ),
};

export const Sizes: Story = {
  name: '尺寸',
  render: () => (
    <div className="flex items-center gap-3">
      <Avatar size="sm">
        <AvatarFallback>S</AvatarFallback>
      </Avatar>
      <Avatar size="default">
        <AvatarFallback>M</AvatarFallback>
      </Avatar>
      <Avatar size="lg">
        <AvatarFallback>L</AvatarFallback>
      </Avatar>
    </div>
  ),
};

export const WithBadge: Story = {
  name: '带徽标',
  render: () => (
    <Avatar>
      <AvatarFallback>AI</AvatarFallback>
      <AvatarBadge />
    </Avatar>
  ),
};

export const Group: Story = {
  name: '头像组',
  render: () => (
    <AvatarGroup>
      <Avatar>
        <AvatarFallback>A</AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarFallback>B</AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarImage src="https://api.dicebear.com/9.x/shapes/svg?seed=xizhi" alt="" />
        <AvatarFallback>C</AvatarFallback>
      </Avatar>
      <AvatarGroupCount>+4</AvatarGroupCount>
    </AvatarGroup>
  ),
};
