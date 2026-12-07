import type { Meta, StoryObj } from '@storybook/react';
import { ActivityLog, ActivityLogLine, ActivityLogTitle } from "../src/index.js";

function Example() {
  return (
    <ActivityLog className="w-64"><ActivityLogLine><ActivityLogTitle>已读取项目文档</ActivityLogTitle></ActivityLogLine><ActivityLogLine status="running"><ActivityLogTitle>正在生成摘要</ActivityLogTitle></ActivityLogLine></ActivityLog>
  );
}

export default {
  id: 'ui-trace',
  title: '基础组件/ActivityLog',
  component: ActivityLog,
  tags: ['autodocs', '!dev'],
} satisfies Meta;

export const Default: StoryObj = { name: '默认', render: Example };
