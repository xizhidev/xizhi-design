import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { SettingsMultiSelect } from '../src/components/select.js';

const options = [{ value: 'desktop', label: '桌面' }, { value: 'web', label: '网页' }];

function Example() {
  const [values, setValues] = useState<string[]>([]);
  return <SettingsMultiSelect values={values} onValuesChange={setValues} options={options} placeholder="选择平台" />;
}

const meta = {
  id: 'ui-settings-multi-select',
  title: '基础组件/SettingsMultiSelect',
  component: SettingsMultiSelect,
  args: { values: [], options, onValuesChange: () => undefined },
  tags: ['autodocs', '!dev'],
} satisfies Meta;

export default meta;
export const Preview: StoryObj<typeof meta> = { name: '交互预览', render: Example };
