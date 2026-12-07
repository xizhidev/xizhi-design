import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Slider } from '../src/index.js';

export default {
  id: 'ui-slider',
  title: '基础组件/Slider',
  component: Slider,
  tags: ['autodocs', '!dev'],
} satisfies Meta;

export const Default: StoryObj = {
  name: '拖动滑块与实时数值',
  render: function Volume() {
    const [volume, setVolume] = useState(35);
    return (
      <div className="grid w-64 max-w-full gap-2">
        <div className="flex justify-between text-sm"><span>音量</span><output>{volume}%</output></div>
        <Slider ariaLabel="音量" value={volume} onValueChange={setVolume} />
      </div>
    );
  },
};

export const Range: StoryObj = {
  name: '双滑块范围',
  render: function RangeExample() {
    const [range, setRange] = useState([20, 65]);
    return (
      <div className="grid w-64 max-w-full gap-2">
        <output className="text-sm">预算 {range[0]}–{range[1]}</output>
        <Slider ariaLabel={(index) => index === 0 ? '最低预算' : '最高预算'} value={range} onValueChange={setRange} />
      </div>
    );
  },
};

export const Steps: StoryObj = {
  name: '离散步进',
  render: () => (
    <div className="w-64 max-w-full">
      <Slider ariaLabel="播放速度" defaultValue={1} min={0.5} max={2} step={0.5} />
      <div className="flex justify-between px-2 text-xs text-muted-foreground"><span>0.5×</span><span>1×</span><span>1.5×</span><span>2×</span></div>
    </div>
  ),
};

export const Disabled: StoryObj = {
  name: '禁用状态',
  render: () => <div className="w-64 max-w-full"><Slider ariaLabel="音量" defaultValue={35} disabled /></div>,
};

const effortLevels = ['快速', '低', '中等', '高', '很高', '最高'];

export const ModelEffort: StoryObj = {
  name: '模型推理强度',
  render: function EffortExample() {
    const [level, setLevel] = useState(2);
    return (
      <div className="grid w-72 max-w-full gap-3">
        <output className="text-sm">推理强度：{effortLevels[level]}</output>
        <Slider variant="stepped" ariaLabel="推理强度" min={0} max={5} step={1}
          value={level} onValueChange={setLevel} getAriaValueText={(formatted, value) => effortLevels[value] ?? formatted} />
      </div>
    );
  },
};

export const Puzzle: StoryObj = {
  name: '拼图验证码滑块',
  render: function PuzzleExample() {
    const [offset, setOffset] = useState(0);
    const [status, setStatus] = useState('');
    return (
      <div className="grid w-72 max-w-full gap-2">
        <Slider.Captcha width={320} height={140} pieceWidth={44} pieceY={48}
          background={<div className="size-full bg-linear-to-br from-sky-300 to-indigo-500">
            <div className="absolute aspect-square w-[13.75%] rounded-md bg-black/25" style={{ left: '62.5%', top: '34.3%' }} />
          </div>}
          piece={<div className="aspect-square rounded-md border-2 border-white bg-sky-200" />}
          offset={offset} onOffsetChange={setOffset}
          onConfirm={(value) => setStatus(Math.abs(value - 200) <= 8 ? '拼图已对齐' : '请继续对齐拼图')} />
        <output className="text-sm">{status}</output>
      </div>
    );
  },
};
