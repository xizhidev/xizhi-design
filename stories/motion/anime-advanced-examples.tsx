import { animate, createLayout, createTimeline, onScroll, utils } from 'animejs';
import { useEffect, useRef, useState } from 'react';

export function LayoutUpdate() {
  const ref = useRef<HTMLDivElement>(null);
  const action = useRef<() => void>(null);
  useEffect(() => {
    const row = ref.current!;
    const layout = createLayout(row);
    action.current = () => layout.update(() => row.append(row.firstElementChild!), { duration: 500 });
    return () => { layout.revert(); action.current = null; };
  }, []);
  return <div className="grid w-64 gap-3">
    <button type="button" onClick={() => action.current?.()}>交换顺序</button>
    <div ref={ref} className="flex gap-2">
      {['甲', '乙', '丙'].map((label) => <span key={label} className="rounded bg-muted p-4">{label}</span>)}
    </div>
  </div>;
}

export function ScrollObserver() {
  const container = useRef<HTMLDivElement>(null);
  const target = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = target.current!;
    const observer = onScroll({ container: container.current!, target: node, sync: true });
    const animation = animate(node, { x: [0, 140], ease: 'linear', autoplay: observer });
    return () => { observer.revert(); animation.revert(); };
  }, []);
  return <div ref={container} className="h-32 w-64 overflow-auto rounded border border-border p-3">
    <p className="h-28">向下滚动</p>
    <div ref={target} className="size-8 rounded bg-primary" />
    <div className="h-36" />
  </div>;
}

export function TimelineSeek() {
  const box = useRef<HTMLDivElement>(null);
  const timeline = useRef<ReturnType<typeof createTimeline>>(null);
  useEffect(() => {
    const playback = createTimeline({ autoplay: false }).add(box.current!, { x: 140, rotate: 180, duration: 1000 });
    timeline.current = playback;
    return () => { playback.revert(); timeline.current = null; };
  }, []);
  return <div className="grid w-64 gap-3">
    <input type="range" min={0} max={1000} defaultValue={0} aria-label="时间轴进度"
      onChange={(event) => timeline.current?.seek(event.currentTarget.valueAsNumber)} />
    <div ref={box} className="size-8 rounded bg-primary" />
  </div>;
}

export function TimelineLabels() {
  const first = useRef<HTMLDivElement>(null);
  const second = useRef<HTMLDivElement>(null);
  const timeline = useRef<ReturnType<typeof createTimeline>>(null);
  useEffect(() => {
    const playback = createTimeline({ autoplay: false })
      .label('start', 0)
      .add(first.current!, { x: 140, duration: 850 }, 'start')
      .add(second.current!, { x: 100, duration: 850 }, 'start+=180');
    timeline.current = playback;
    return () => { playback.revert(); timeline.current = null; };
  }, []);
  return <div className="grid w-64 gap-2">
    <button type="button" onClick={() => timeline.current?.restart()}>按标签重新播放</button>
    <div ref={first} className="size-7 rounded bg-primary" />
    <div ref={second} className="size-7 rounded-full bg-primary/60" />
  </div>;
}

export function AnimationKeyframes() {
  const box = useRef<HTMLDivElement>(null);
  const animation = useRef<ReturnType<typeof animate>>(null);
  useEffect(() => {
    return () => { animation.current?.revert(); };
  }, []);
  return <div className="grid w-64 gap-3">
    <button type="button" onClick={() => {
      animation.current?.revert();
      animation.current = animate(box.current!, {
        keyframes: [{ x: 100, rotate: 45 }, { x: 155, rotate: 90 }, { x: 0, rotate: 0 }],
        duration: 1250,
      });
    }}>播放关键帧</button>
    <div ref={box} className="size-8 rounded bg-primary" />
  </div>;
}

export function ClampAndSnap() {
  const [value, setValue] = useState(0);
  const x = utils.snap(utils.clamp(value, 0, 160), 20);
  return <div className="grid w-64 gap-3">
    <input type="range" min={-40} max={220} value={value} aria-label="原始位移"
      onChange={(event) => setValue(event.currentTarget.valueAsNumber)} />
    <output>输入 {value}，吸附到 {x}</output>
    <div className="size-8 rounded bg-primary" style={{ transform: `translateX(${x}px)` }} />
  </div>;
}

export function PlaybackControls() {
  const box = useRef<HTMLDivElement>(null);
  const playback = useRef<ReturnType<typeof animate>>(null);
  useEffect(() => {
    const animation = animate(box.current!, { x: 145, duration: 1100, autoplay: false });
    playback.current = animation;
    return () => { animation.revert(); playback.current = null; };
  }, []);
  return <div className="grid w-64 gap-3">
    <div className="flex flex-wrap gap-3">
      <button type="button" onClick={() => playback.current?.play()}>播放</button>
      <button type="button" onClick={() => playback.current?.pause()}>暂停</button>
      <button type="button" onClick={() => playback.current?.reverse()}>反向</button>
      <button type="button" onClick={() => playback.current?.restart()}>重播</button>
    </div>
    <div ref={box} className="size-8 rounded bg-primary" />
  </div>;
}

export function SvgWave() {
  const shape = useRef<SVGPathElement>(null);
  const playback = useRef<ReturnType<typeof animate>>(null);
  useEffect(() => () => { playback.current?.revert(); }, []);
  return <div className="grid w-64 gap-3">
    <button type="button" onClick={() => {
      playback.current?.revert();
      playback.current = animate(shape.current!, {
        strokeWidth: [2, 8, 2], opacity: [1, 0.5, 1], duration: 900,
      });
    }}>播放描边脉冲</button>
    <svg viewBox="0 0 160 56" className="w-full text-primary">
      <path ref={shape} d="M8 28 Q44 2 80 28 T152 28" fill="none" stroke="currentColor" strokeWidth={2} />
    </svg>
  </div>;
}
