import type { Meta, StoryObj } from '@storybook/react';
import { Bubble, BubbleContent } from "../src/index.js";

function Example() {
  return (
    <Bubble align="end"><BubbleContent>请整理这份会议纪要。</BubbleContent></Bubble>
  );
}

export default {
  id: 'ui-bubble',
  title: '基础组件/Bubble',
  component: Bubble,
  tags: ['autodocs', '!dev'],
} satisfies Meta;

export const Default: StoryObj = { name: '默认', render: Example };
