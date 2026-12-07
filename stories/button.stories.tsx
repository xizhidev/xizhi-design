import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Spinner } from '../src/components/spinner.js';
import { Button } from '../src/components/button.js';

const meta = {
  id: 'ui-button', title: '基础组件/Button',
  component: Button,
  tags: ['autodocs', '!dev'],
  parameters: {
    docs: {
      description: {
        component: '触发页面操作。可通过 `variant` 选择按钮外观。所有可用变体均有悬停反馈，禁用按钮不可交互。',
      },
    },
  },
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'neutral', 'gradient', 'outline', 'secondary', 'ghost', 'destructive', 'destructiveSolid', 'link', 'cream', 'pill'],
    },
    size: {
      control: 'select',
      options: ['default', 'xs', 'sm', 'lg', 'icon', 'icon-xs', 'icon-sm', 'icon-lg', 'pill'],
    },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

function ContinueExample({ children, ...args }: React.ComponentProps<typeof Button>) {
  const [continued, setContinued] = useState(false);
  return (
    <div className="grid gap-2">
      <Button {...args} onClick={() => setContinued(true)}>{children}</Button>
      <span role="status" className="min-h-5 text-sm text-muted-foreground">
        {continued && '已继续'}
      </span>
    </div>
  );
}

export const Default: Story = {
  name: '默认',
  render: (args) => <ContinueExample {...args} />,
  args: {
    children: '继续',
  },
};

export const Outline: Story = {
  name: '描边按钮',
  args: {
    children: '取消',
    variant: 'outline',
  },
};

export const Destructive: Story = {
  name: '危险状态',
  args: {
    children: '删除',
    variant: 'destructive',
  },
};

export const Gradient: Story = {
  name: '渐变主操作',
  args: { variant: 'gradient', size: 'lg', children: '进入空智四库' },
  parameters: { docs: { source: { code: `import { Spinner } from '../src/components/spinner.js';
import { Button } from '@xizhi/design';

<Button variant="gradient" size="lg">进入空智四库</Button>` } } },
};

const variantExamples = {
  default: '主按钮',
  neutral: '中性实底',
  gradient: '渐变',
  outline: '描边',
  secondary: '次要',
  ghost: '幽灵',
  destructive: '危险',
  destructiveSolid: '实底危险',
  link: '链接',
  cream: '背景色',
  pill: '胶囊',
} satisfies Record<NonNullable<React.ComponentProps<typeof Button>['variant']>, string>;

export const HoverStates: Story = {
  name: '各变体的悬停反馈',
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      {(Object.keys(variantExamples) as (keyof typeof variantExamples)[]).map((variant) => (
        <Button key={variant} variant={variant}>{variantExamples[variant]}</Button>
      ))}
      <Button disabled>已禁用</Button>
    </div>
  ),
};

export const Loading: Story = {
  name: '提交中',
  render: () => <Button aria-busy="true" disabled><Spinner aria-hidden="true" />提交中</Button>,
};
