import type { Meta, StoryObj } from '@storybook/react';
import { Marker, MarkerContent } from "../src/index.js";

function Example() {
  return (
    <Marker><MarkerContent>已连接工作区</MarkerContent></Marker>
  );
}

export default {
  id: 'ui-marker',
  title: '基础组件/Marker',
  component: Marker,
  tags: ['autodocs', '!dev'],
} satisfies Meta;

export const Default: StoryObj = { name: '默认', render: Example };
