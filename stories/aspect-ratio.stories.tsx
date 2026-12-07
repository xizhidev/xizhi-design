import type { Meta, StoryObj } from '@storybook/react';
import { AspectRatio } from "../src/index.js";

function Example() {
  return (
    <div className="w-64"><AspectRatio ratio={16 / 9}><div className="grid h-full place-items-center rounded-md bg-muted">16:9</div></AspectRatio></div>
  );
}

export default {
  id: 'ui-aspect-ratio',
  title: '基础组件/AspectRatio',
  component: AspectRatio,
  tags: ['autodocs', '!dev'],
} satisfies Meta;

export const Default: StoryObj = { name: '默认', render: Example };
