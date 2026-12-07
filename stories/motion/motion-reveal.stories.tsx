import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { Button, MotionReveal, type MotionRevealProps } from '../../src/index.js';

type ExampleProps = Pick<MotionRevealProps, 'direction' | 'transition'> & {
  heading: string;
  description: string;
};

function RevealExample({ heading, description, ...motionProps }: ExampleProps) {
  const [cycle, setCycle] = useState(0);
  return (
    <div className="grid w-80 max-w-full gap-4">
      <MotionReveal key={cycle} {...motionProps} className="rounded-xl border border-border bg-card p-5">
        <strong>{heading}</strong>
        <p className="mt-1 text-sm text-muted-foreground">{description}</p>
      </MotionReveal>
      <Button variant="outline" onClick={() => setCycle((value) => value + 1)}>重新播放</Button>
    </div>
  );
}

export default {
  id: 'motion-reveal',
  title: '动效/Motion/MotionReveal',
  component: MotionReveal,
  tags: ['autodocs', '!dev'],
} satisfies Meta<typeof MotionReveal>;

export const Preview: StoryObj = {
  name: '摘要卡片 · 向上弹入',
  render: () => <RevealExample heading="项目摘要" description="任务完成后，在当前位置呈现摘要。" />,
};

export const Notification: StoryObj = {
  name: '通知 · 向下滑入',
  render: () => <RevealExample direction="down" heading="文件已保存" description="操作结果从页面顶部出现。" />,
};

export const SidePanel: StoryObj = {
  name: '详情面板 · 从右侧进入',
  render: () => <RevealExample direction="left" heading="任务详情" description="从右侧打开当前任务的详细信息。" />,
};

export const Navigation: StoryObj = {
  name: '侧栏 · 从左侧进入',
  render: () => <RevealExample direction="right" heading="项目导航" description="从左侧展开当前工作区的入口。" />,
};

export const Fade: StoryObj = {
  name: '内容替换 · 原地淡入',
  render: () => <RevealExample direction="fade" transition={{ duration: 0.4 }} heading="搜索结果" description="结果加载完成后，在原位置显示。" />,
};
