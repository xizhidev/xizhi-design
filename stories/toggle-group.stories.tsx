import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { ToggleGroup, ToggleGroupItem } from "../src/index.js";

const alignments = [
  { value: 'left', label: '左对齐', className: 'text-left' },
  { value: 'center', label: '居中', className: 'text-center' },
  { value: 'right', label: '右对齐', className: 'text-right' },
];

function Example() {
  const [value, setValue] = useState<string[]>(['left']);
  const alignment = alignments.find((option) => option.value === value[0]) ?? alignments[0];

  return (
    <div className="grid w-full max-w-sm gap-3">
      <ToggleGroup
        variant="outline"
        aria-label="文字对齐"
        value={value}
        onValueChange={(next) => { if (next.length > 0) setValue(next); }}
      >
        {alignments.map(({ value, label }) => (
          <ToggleGroupItem key={value} value={value}>{label}</ToggleGroupItem>
        ))}
      </ToggleGroup>
      <p className={`w-full rounded-md border border-border p-3 ${alignment.className}`}>
        当前对齐方式：{alignment.label}
      </p>
    </div>
  );
}

export default {
  id: 'ui-toggle-group',
  title: '基础组件/ToggleGroup',
  component: ToggleGroup,
  tags: ['autodocs', '!dev'],
} satisfies Meta;

export const Default: StoryObj = { name: '默认', render: Example };
