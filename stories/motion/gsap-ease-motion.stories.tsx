import type { Meta, StoryObj } from '@storybook/react';
import { gsap } from 'gsap';
import { useState } from 'react';
import { Button, GsapEaseMotion } from '../../src/index.js';

const linear = 'xizhi.storybook.linear';
const overshoot = 'xizhi.storybook.overshoot';
const registeredEases = [
  { name: linear, label: '自定义线性缓动', curve: (progress: number) => progress },
  { name: overshoot, label: '越过终点后回落', curve: (progress: number) => {
    const offset = progress - 1;
    return 1 + offset * offset * (2.7 * offset + 1.7);
  } },
];

function EasingExample({ compare = false }: { compare?: boolean }) {
  const [cycle, setCycle] = useState(0);

  function play() {
    registeredEases.forEach(({ name, curve }) => gsap.registerEase(name, curve));
    setCycle((current) => current + 1);
  }

  return (
    <div className="grid w-64 max-w-full gap-4">
      {(compare ? registeredEases : registeredEases.slice(0, 1)).map(({ name, label }) => (
        <div key={name} className="grid gap-2">
          <span className="text-sm">{label}</span>
          <div className="rounded-full border border-border bg-muted p-1">
            <GsapEaseMotion key={cycle} ease={cycle ? name : 'none'} distance={cycle ? 100 : 0}
              duration={1.15} className="size-5 rounded-full bg-primary" />
          </div>
        </div>
      ))}
      <Button variant="outline" onClick={play}>{cycle ? '重新播放' : '注册并播放'}</Button>
    </div>
  );
}

export default {
  id: 'motion-gsap-ease-motion',
  title: '动效/GSAP/GsapEaseMotion',
  component: GsapEaseMotion,
  tags: ['autodocs', '!dev'],
} satisfies Meta<typeof GsapEaseMotion>;

export const Preview: StoryObj = { name: '注册命名缓动并应用到位移', render: () => <EasingExample /> };
export const CurveComparison: StoryObj = { name: '曲线对比 · 线性和越界回弹', render: () => <EasingExample compare /> };
