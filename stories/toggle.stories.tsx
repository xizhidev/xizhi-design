import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Toggle } from "../src/index.js";

function Example() {
  const [bold, setBold] = useState(false);

  return (
    <div className="grid w-full max-w-sm gap-3">
      <Toggle variant="outline" className="justify-self-start" pressed={bold} onPressedChange={setBold}>
        粗体
      </Toggle>
      <p className={bold ? "font-bold" : "font-normal"}>点击「粗体」切换这段文字的字重。</p>
    </div>
  );
}

export default {
  id: 'ui-toggle',
  title: '基础组件/Toggle',
  component: Toggle,
  tags: ['autodocs', '!dev'],
} satisfies Meta;

export const Default: StoryObj = { name: '默认', render: Example };
