import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { SettingsSelect } from '../src/components/select.js';

function SettingsSelectDemo() {
  const [value, setValue] = useState<'en' | 'zh'>('en');
  return (
    <SettingsSelect
      value={value}
      onValueChange={setValue}
      options={[
        { value: 'en', label: '英语' },
        { value: 'zh', label: '中文' },
      ]}
    />
  );
}

const meta = {
  id: 'ui-settingsselect', title: '基础组件/SettingsSelect',
  component: SettingsSelect,
  tags: ['autodocs', '!dev'],
  parameters: {
    docs: {
      description: {
        component: '用于语言、主题等设置项，可通过选项定义值和标签。',
      },
    },
  },
} satisfies Meta<typeof SettingsSelect>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: '默认',
  args: {
    value: 'en',
    onValueChange: () => undefined,
    options: [
      { value: 'en', label: '英语' },
      { value: 'zh', label: '中文' },
    ],
  },
  render: () => <SettingsSelectDemo />,
};

export const Disabled: Story = {
  name: '禁用状态',
  args: {
    value: 'en',
    disabled: true,
    onValueChange: () => undefined,
    options: [
      { value: 'en', label: '英语' },
      { value: 'zh', label: '中文' },
    ],
  },
};
