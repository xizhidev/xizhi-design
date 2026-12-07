import type { Meta, StoryObj } from '@storybook/react';
import { Spinner } from "../src/index.js";

function Example() {
  return (
    <Spinner aria-label="正在加载项目" />
  );
}

export default {
  id: 'ui-spinner',
  title: '基础组件/Spinner',
  component: Spinner,
  tags: ['autodocs', '!dev'],
} satisfies Meta;

export const Default: StoryObj = { name: '默认', render: Example };
