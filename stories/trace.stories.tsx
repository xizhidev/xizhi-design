import type { Meta, StoryObj } from '@storybook/react';
import { Trace, TraceLine, TraceTitle } from "../src/index.js";

function Example() {
  return (
    <Trace className="w-64"><TraceLine><TraceTitle>已读取项目文档</TraceTitle></TraceLine><TraceLine status="running"><TraceTitle>正在生成摘要</TraceTitle></TraceLine></Trace>
  );
}

export default {
  id: 'ui-trace',
  title: '基础组件/Trace',
  component: Trace,
  tags: ['autodocs', '!dev'],
} satisfies Meta;

export const Default: StoryObj = { name: '默认', render: Example };
