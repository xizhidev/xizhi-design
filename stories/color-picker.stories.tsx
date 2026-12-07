import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { ColorPicker } from '../src/index.js';

export default {
  id: 'ui-color-picker',
  title: '基础组件/ColorPicker',
  component: ColorPicker,
  tags: ['autodocs', '!dev'],
} satisfies Meta<typeof ColorPicker>;

function Example() {
  const [color, setColor] = useState('#2563eb');
  return (
    <div className="grid w-64 max-w-full gap-3">
      <ColorPicker label="品牌色" value={color} onValueChange={setColor} />
      <div aria-hidden="true" className="h-12 rounded-md border border-border" style={{ backgroundColor: color }} />
      <output className="text-sm">当前颜色：{color}</output>
    </div>
  );
}

export const Preview: StoryObj = { name: '输入和屏幕取色', render: Example };
