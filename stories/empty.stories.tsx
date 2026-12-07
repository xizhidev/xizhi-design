import type { Meta, StoryObj } from '@storybook/react';
import { Empty, EmptyHeader, EmptyTitle, EmptyDescription, EmptyContent, Button } from "../src/index.js";

function Example() {
  return (
    <Empty><EmptyHeader><EmptyTitle>暂无项目</EmptyTitle><EmptyDescription>新建项目后即可开始协作。</EmptyDescription></EmptyHeader><EmptyContent><Button>新建项目</Button></EmptyContent></Empty>
  );
}

export default {
  id: 'ui-empty',
  title: '基础组件/Empty',
  component: Empty,
  tags: ['autodocs', '!dev'],
} satisfies Meta;

export const Default: StoryObj = { name: '默认', render: Example };
