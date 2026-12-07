import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { DatePicker } from '../src/index.js';

export default { id: 'ui-datepicker', title: '基础组件/DatePicker', component: DatePicker, tags: ['autodocs', '!dev'], parameters: { docs: { description: { component: '通过日历选择日期。由应用管理 `value` 和 `onValueChange`。' } } } } satisfies Meta<typeof DatePicker>;

function DatePickerExample() {
  const [value, setValue] = useState('');
  return <DatePicker ariaLabel="日期" value={value} onValueChange={setValue} />;
}

export const Default: StoryObj = { name: '默认', render: () => <DatePickerExample /> };
