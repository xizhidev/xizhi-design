import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { Button, Tag } from '../src/index.js';

export default {
  id: 'ui-tag',
  title: '基础组件/Tag',
  component: Tag,
  tags: ['autodocs', '!dev'],
  argTypes: { variant: { options: ['subtle', 'outline', 'solid', 'info', 'success', 'warning', 'error'] } },
} satisfies Meta<typeof Tag>;

export const Default: StoryObj = {
  name: '标签样式',
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Tag>设计规范</Tag>
      <Tag variant="outline">组件文档</Tag>
      <Tag variant="solid">已发布</Tag>
    </div>
  ),
};

function RemovableTags() {
  const labels = ['组件', '文档', '主题'];
  const [tags, setTags] = useState(labels);
  return (
    <div className="flex flex-wrap items-center gap-2">
      {tags.map((tag) => (
        <Tag key={tag} removeLabel={`移除标签 ${tag}`} onRemove={() => setTags((items) => items.filter((item) => item !== tag))}>
          {tag}
        </Tag>
      ))}
      <Button variant="outline" size="sm" onClick={() => setTags(labels)}>重置</Button>
    </div>
  );
}

export const Removable: StoryObj = { name: '可移除标签', render: RemovableTags };

export const Status: StoryObj = {
  name: '状态标签',
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Tag variant="info">待处理</Tag>
      <Tag variant="success">已发布</Tag>
      <Tag variant="warning">待审核</Tag>
      <Tag variant="error">发布失败</Tag>
    </div>
  ),
};
