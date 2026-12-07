import type { Meta, StoryObj } from '@storybook/react';
import { DirectionProvider, ButtonGroup, Button } from "../src/index.js";

function Example() {
  return (
    <DirectionProvider direction="rtl"><div dir="rtl"><ButtonGroup><Button>第一个</Button><Button>第二个</Button></ButtonGroup></div></DirectionProvider>
  );
}

export default {
  id: 'ui-direction',
  title: '基础组件/DirectionProvider',
  component: DirectionProvider,
  tags: ['autodocs', '!dev'],
} satisfies Meta;

export const Default: StoryObj = { name: '默认', render: Example };
