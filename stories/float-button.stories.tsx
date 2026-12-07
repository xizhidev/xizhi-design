import type { Meta, StoryObj } from '@storybook/react';
import { MessageCircle } from 'lucide-react';
import { useState } from 'react';
import { FloatButton } from '../src/index.js';

const meta = {
  id: 'ui-float-button',
  title: '基础组件/FloatButton',
  component: FloatButton,
  tags: ['autodocs', '!dev'],
  parameters: { layout: 'padded' },
  argTypes: {
    draggable: { options: [true, false], table: { defaultValue: { summary: 'false' } } },
    position: { options: ['fixed', 'absolute'], table: { defaultValue: { summary: 'fixed' } } },
  },
} satisfies Meta<typeof FloatButton>;

export default meta;
type Story = StoryObj<typeof meta>;

function Example({ draggable = false }: { draggable?: boolean }) {
  const [count, setCount] = useState(0);
  return (
    <div className="relative mx-auto h-56 w-full max-w-xl rounded-xl border border-border bg-card p-5 text-card-foreground">
      <p className="text-sm">{draggable ? '拖动按钮调整位置，点击可打开帮助。' : '点击右下角按钮打开帮助。'}</p>
      <output className="mt-2 block text-sm text-muted-foreground">打开帮助次数：{count}</output>
      <FloatButton position="absolute" draggable={draggable} aria-label="打开帮助" onClick={() => setCount((value) => value + 1)}>
        <MessageCircle aria-hidden="true" />
      </FloatButton>
    </div>
  );
}

export const Fixed: Story = {
  name: '固定位置',
  render: () => <Example />,
};

export const Draggable: Story = {
  name: '可拖拽',
  render: () => <Example draggable />,
};
