import type { Meta, StoryObj } from '@storybook/react';
import { InputGroup, InputGroupInput, InputGroupAddon } from "../src/index.js";

function Example() {
  return (
    <InputGroup className="w-64"><InputGroupInput aria-label="域名" placeholder="工作区" /><InputGroupAddon align="inline-end">.example.com</InputGroupAddon></InputGroup>
  );
}

export default {
  id: 'ui-input-group',
  title: '基础组件/InputGroup',
  component: InputGroup,
  tags: ['autodocs', '!dev'],
  parameters: {
    docs: {
      description: {
        component: '将鼠标移到输入控件组上，或用鼠标和键盘聚焦输入框，查看外层边框的变化。',
      },
    },
  },
} satisfies Meta;

export const Default: StoryObj = { name: '默认', render: Example };
