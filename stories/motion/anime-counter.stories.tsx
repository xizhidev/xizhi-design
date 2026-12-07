import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { AnimeCounter, Button, type AnimeCounterProps } from '../../src/index.js';

const integer = new Intl.NumberFormat('zh-CN');
const percent = new Intl.NumberFormat('zh-CN', { style: 'percent', maximumFractionDigits: 1 });
const currency = new Intl.NumberFormat('zh-CN', { style: 'currency', currency: 'CNY' });

type ExampleProps = Pick<AnimeCounterProps, 'format' | 'duration'> & {
  label: string;
  initial: number;
  next: number;
  action: string;
};

function CounterExample({ label, initial, next, action, ...animation }: ExampleProps) {
  const [value, setValue] = useState(initial);
  return (
    <div className="grid w-64 max-w-full gap-3 rounded-xl border border-border bg-card p-5">
      <span className="text-sm text-muted-foreground">{label}</span>
      <AnimeCounter {...animation} from={initial} value={value} className="text-3xl font-semibold tabular-nums" />
      <Button variant="outline" onClick={() => setValue((current) => current === initial ? next : initial)}>{action}</Button>
    </div>
  );
}

export default {
  id: 'motion-anime-counter',
  title: '动效/Anime.js/AnimeCounter',
  component: AnimeCounter,
  tags: ['autodocs', '!dev'],
} satisfies Meta<typeof AnimeCounter>;

export const Preview: StoryObj = {
  name: '统计指标 · 千分位计数',
  render: () => <CounterExample label="已处理文档" initial={1280} next={2048} action="切换统计" format={integer.format} />,
};

export const Progress: StoryObj = {
  name: '任务进度 · 小数百分比',
  render: () => <CounterExample label="交付进度" initial={0.32} next={0.865} action="切换进度" format={percent.format} />,
};

export const Balance: StoryObj = {
  name: '账户余额 · 金额扣减',
  render: () => <CounterExample label="可用余额" initial={1250.5} next={999.9} action="模拟支出或退款" format={currency.format} />,
};

export const LiveMetric: StoryObj = {
  name: '实时指标 · 连续更新目标',
  render: () => <CounterExample label="每秒请求数" initial={42} next={95} duration={1500} action="连续点击，切换采样值" />,
};
