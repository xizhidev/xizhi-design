import type { Meta, StoryObj } from '@storybook/react';
import { Item, ItemContent, ItemTitle, ItemDescription } from "../src/index.js";

function Example() {
  return (
    <Item variant="outline"><ItemContent><ItemTitle>设计规范</ItemTitle><ItemDescription>查看项目的视觉规范。</ItemDescription></ItemContent></Item>
  );
}

export default {
  id: 'ui-item',
  title: '基础组件/Item',
  component: Item,
  tags: ['autodocs', '!dev'],
} satisfies Meta;

export const Default: StoryObj = { name: '默认', render: Example };
