import type { Meta, StoryObj } from '@storybook/react';
import { ChartContainer } from "../../src/index.js";
import { Bar, BarChart } from "recharts";

function Example() {
  return (
    <ChartContainer config={{ visits: { label: "访问量", color: "var(--chart-1)" } }} className="h-40 w-64"><BarChart data={[{ visits: 4 }, { visits: 7 }, { visits: 5 }]}><Bar dataKey="visits" fill="var(--color-visits)" radius={4} /></BarChart></ChartContainer>
  );
}

export default {
  id: 'ui-chart',
  title: 'Chart/ChartContainer',
  component: ChartContainer,
  tags: ['autodocs', '!dev'],
} satisfies Meta;

export const Default: StoryObj = { name: '默认', render: Example };
