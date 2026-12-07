import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Tabs, TabsTrigger } from '../src/components/tabs.js';

function TabsDemo() {
  const [tab, setTab] = useState<'general' | 'advanced'>('general');
  return (
    <div className="w-80 space-y-3">
      <Tabs>
        <TabsTrigger active={tab === 'general'} onClick={() => setTab('general')}>
          通用
        </TabsTrigger>
        <TabsTrigger active={tab === 'advanced'} onClick={() => setTab('advanced')}>
          高级
        </TabsTrigger>
      </Tabs>
      <p className="text-sm text-muted-foreground">
        {tab === 'general' ? '管理基本设置。' : '管理高级选项。'}
      </p>
    </div>
  );
}

const meta = {
  id: 'ui-tabs', title: '基础组件/Tabs',
  component: Tabs,
  tags: ['autodocs', '!dev'],
  parameters: {
    docs: {
      description: {
        component: '由父组件管理选中项，为各个 `TabsTrigger` 传入 `active` 和 `onClick`。',
      },
    },
  },
} satisfies Meta<typeof Tabs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: '默认',
  args: { children: null },
  render: () => <TabsDemo />,
};
