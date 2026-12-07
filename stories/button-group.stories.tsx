import type { Meta, StoryObj } from '@storybook/react';
import { ButtonGroup, Button } from "../src/index.js";

function Example() {
  return (
    <ButtonGroup><Button variant="outline">复制</Button><Button variant="outline">粘贴</Button></ButtonGroup>
  );
}

export default {
  id: 'ui-button-group',
  title: '基础组件/ButtonGroup',
  component: ButtonGroup,
  tags: ['autodocs', '!dev'],
} satisfies Meta;

export const Default: StoryObj = { name: '默认', render: Example };
