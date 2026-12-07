import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { TimePicker } from '../src/index.js';

export default { id: 'ui-timepicker', title: '基础组件/TimePicker', component: TimePicker, tags: ['autodocs', '!dev'], parameters: { docs: { description: { component: '提供小时和分钟选择。由应用控制 `value`，格式为 HH:mm。' } } } } satisfies Meta<typeof TimePicker>;

function TimePickerExample() {
  const [value, setValue] = useState('09:30');
  return <TimePicker ariaLabel="时间" value={value} onValueChange={setValue} />;
}

export const Default: StoryObj = { name: '默认', render: () => <TimePickerExample /> };
