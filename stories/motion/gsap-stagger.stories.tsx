import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { Button, GsapStagger, type GsapStaggerProps } from '../../src/index.js';

type ExampleProps = Pick<GsapStaggerProps, 'axis' | 'from'> & {
  items: string[];
  columns?: boolean;
};

function StaggerExample({ items, columns, ...animation }: ExampleProps) {
  const [cycle, setCycle] = useState(0);
  return (
    <div className="grid w-96 max-w-full gap-4">
      <GsapStagger key={cycle} {...animation} className={columns ? 'grid grid-cols-3 gap-2' : 'grid gap-2'} stagger={0.14}>
        {items.map((item) => (
          <div key={item} className="rounded-lg border border-border bg-card p-3 text-sm">{item}</div>
        ))}
      </GsapStagger>
      <Button variant="outline" onClick={() => setCycle((value) => value + 1)}>重新播放</Button>
    </div>
  );
}

export default {
  id: 'motion-gsap-stagger',
  title: '动效/GSAP/GsapStagger',
  component: GsapStagger,
  tags: ['autodocs', '!dev'],
} satisfies Meta<typeof GsapStagger>;

export const Preview: StoryObj = {
  name: '任务步骤 · 从首项开始',
  render: () => <StaggerExample items={['收集资料', '提取要点', '生成报告']} />,
};

export const Gallery: StoryObj = {
  name: '卡片组 · 从中间向两侧展开',
  render: () => <StaggerExample columns from="center" items={['项目资料', '交付看板', '会议纪要']} />,
};

export const Activity: StoryObj = {
  name: '消息列表 · 从最新一项开始',
  render: () => <StaggerExample axis="x" from="end" items={['创建任务', '上传附件', '提交审核']} />,
};
