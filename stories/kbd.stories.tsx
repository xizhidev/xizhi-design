import type { Meta, StoryObj } from '@storybook/react';
import { KbdGroup, Kbd } from "../src/index.js";

function Example() {
  return (
    <KbdGroup><Kbd>Ctrl</Kbd><Kbd>K</Kbd></KbdGroup>
  );
}

export default {
  id: 'ui-kbd',
  title: '基础组件/键盘按键',
  component: Kbd,
  tags: ['autodocs', '!dev'],
} satisfies Meta;

export const Default: StoryObj = { name: '默认', render: Example };
