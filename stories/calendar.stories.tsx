import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { zhCN } from 'react-day-picker/locale';
import { Calendar } from '../src/index.js';

export default { id: 'ui-calendar', title: '基础组件/Calendar', component: Calendar, tags: ['autodocs', '!dev'], parameters: { docs: { description: { component: '提供日期网格和月份导航，可用于单日期或日期范围选择。' } } } } satisfies Meta<typeof Calendar>;

function SingleDateExample() {
  const [selected, setSelected] = useState<Date | undefined>(new Date(2026, 10, 26));
  return <Calendar mode="single" selected={selected} onSelect={setSelected} defaultMonth={new Date(2026, 10, 1)} locale={zhCN} />;
}

export const SingleDate: StoryObj = {
  name: '单日期',
  render: () => <SingleDateExample />,

};
