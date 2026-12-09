import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Switch } from '../src/components/switch.js';

function SwitchDemo({ size }: { size?: 'sm' | 'default' }) {
  const [on, setOn] = useState(true);
  return (
    <label className="flex items-center gap-2 text-sm">
      <Switch size={size} checked={on} onCheckedChange={setOn} />
      <span>启用通知</span>
    </label>
  );
}

const meta = {
  id: 'ui-switch', title: '基础组件/Switch',
  component: Switch,
  tags: ['autodocs', '!dev'],
  parameters: {
    docs: {
      description: {
        component: '用于布尔设置，支持默认和紧凑尺寸。',
      },
    },
  },
} satisfies Meta<typeof Switch>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  name: '默认',
  render: () => <SwitchDemo />,
};

export const Small: Story = {
  name: '紧凑尺寸',
  render: () => <SwitchDemo size="sm" />,
};

export const Disabled: Story = {
  name: '禁用状态',
  render: () => <Switch checked disabled />,
};

export const Gradient: Story = {
  name: '渐变开启状态',
  render: () => (
    <label className="flex items-center gap-3">
      启用 Skill
      <Switch variant="gradient" defaultChecked />
    </label>
  ),
  parameters: { docs: { source: { code: `import { Switch } from '@xizhidev/design';

<Switch variant="gradient" defaultChecked aria-label="启用 Skill" />` } } },
};
