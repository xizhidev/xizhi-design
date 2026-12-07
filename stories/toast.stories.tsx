import type { Meta, StoryObj } from '@storybook/react';
import { BaseToaster, Button, baseToast } from "../src/index.js";

function Example() {
  return (
    <><BaseToaster /><Button onClick={() => baseToast.add({ title: "已保存", description: "项目设置已更新。" })}>显示通知</Button></>
  );
}

export default {
  id: 'ui-toast',
  title: '基础组件/Toast',
  component: BaseToaster,
  tags: ['autodocs', '!dev'],
} satisfies Meta;

export const Default: StoryObj = { name: '默认', render: Example };
