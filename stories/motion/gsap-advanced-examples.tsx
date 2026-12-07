import { gsap } from 'gsap';
import { CustomEase } from 'gsap/CustomEase';
import { Flip } from 'gsap/Flip';
import { MorphSVGPlugin } from 'gsap/MorphSVGPlugin';
import { Observer } from 'gsap/Observer';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
import { ScrambleTextPlugin } from 'gsap/ScrambleTextPlugin';
import { TextPlugin } from 'gsap/TextPlugin';
import { useEffect, useRef } from 'react';

export function CustomEaseCurve() {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const target = box.current;
    return () => { gsap.killTweensOf(target); };
  }, []);
  return <div className="grid w-64 gap-3">
    <button type="button" onClick={() => {
      gsap.registerPlugin(CustomEase);
      const ease = CustomEase.create('xizhi.curve', 'M0,0 C0.12,0.68 0.38,1 1,1');
      gsap.fromTo(box.current, { x: 0 }, { x: 145, ease, duration: 1, overwrite: true });
    }}>播放自定义曲线</button>
    <div ref={box} className="size-8 rounded bg-primary" />
  </div>;
}

export function FlipLayout() {
  const row = useRef<HTMLDivElement>(null);
  const animation = useRef<gsap.core.Timeline>(null);
  useEffect(() => () => { animation.current?.kill(); }, []);
  return <div className="grid w-64 gap-3">
    <button type="button" onClick={() => {
      gsap.registerPlugin(Flip);
      const list = row.current!;
      const layout = Flip.getState(list.children);
      list.append(list.firstElementChild!);
      animation.current = Flip.from(layout, { duration: 0.5, ease: 'power2.out' });
    }}>交换卡片位置</button>
    <div ref={row} className="flex gap-2">
      {['甲', '乙', '丙'].map((label) => <span key={label} className="rounded bg-muted p-4">{label}</span>)}
    </div>
  </div>;
}

export function MorphSvg() {
  const shape = useRef<SVGPathElement>(null);
  const tween = useRef<gsap.core.Tween>(null);
  useEffect(() => () => { tween.current?.kill(); }, []);
  return <div className="grid gap-3">
    <button type="button" onClick={() => {
      gsap.registerPlugin(MorphSVGPlugin);
      tween.current?.revert();
      tween.current = gsap.to(shape.current, { morphSVG: 'M16 16 H84 V64 H16 Z', duration: 0.65, repeat: 1, yoyo: true });
    }}>播放形变</button>
    <svg className="h-24 w-36 text-primary" viewBox="0 0 100 80">
      <path ref={shape} d="M50 8 L92 70 H8 Z" fill="currentColor" />
    </svg>
  </div>;
}

export function ObserveGesture() {
  const surface = useRef<HTMLDivElement>(null);
  const indicator = useRef<HTMLDivElement>(null);
  useEffect(() => {
    gsap.registerPlugin(Observer);
    const observer = Observer.create({
      target: surface.current!, type: 'wheel,touch,pointer',
      onChange: (self) => gsap.to(indicator.current, { x: gsap.utils.clamp(-60, 60, self.deltaX || self.deltaY), duration: 0.2, overwrite: true }),
      onStop: () => gsap.to(indicator.current, { x: 0, duration: 0.3, overwrite: true }),
    });
    const dot = indicator.current;
    return () => { observer.kill(); gsap.killTweensOf(dot); };
  }, []);
  return <div ref={surface} className="grid w-64 touch-none justify-items-center gap-3 rounded border border-border p-4">
    <span>在此区域滚动或拖动</span>
    <div ref={indicator} className="size-7 rounded-full bg-primary" />
  </div>;
}

export function ScrollToTarget() {
  const viewport = useRef<HTMLDivElement>(null);
  const end = useRef<HTMLDivElement>(null);
  const tween = useRef<gsap.core.Tween>(null);
  useEffect(() => () => { tween.current?.kill(); }, []);
  return <div className="grid w-64 gap-3">
    <button type="button" onClick={() => {
      gsap.registerPlugin(ScrollToPlugin);
      const panel = viewport.current!;
      tween.current = gsap.to(panel, { scrollTo: panel.scrollTop ? 0 : end.current!, duration: 0.6, overwrite: true });
    }}>切换滚动位置</button>
    <div ref={viewport} className="h-28 overflow-auto rounded border border-border p-3">
      <p className="h-40">起点</p><div ref={end}>终点</div>
    </div>
  </div>;
}

export function ReplaceText() {
  const output = useRef<HTMLOutputElement>(null);
  const tween = useRef<gsap.core.Tween>(null);
  useEffect(() => () => { tween.current?.kill(); }, []);
  return <div className="grid w-64 gap-3">
    <button type="button" onClick={() => {
      gsap.registerPlugin(TextPlugin);
      tween.current?.revert();
      tween.current = gsap.to(output.current, { text: '项目已准备就绪', duration: 1, ease: 'none' });
    }}>播放文本替换</button>
    <output ref={output}>准备中</output>
  </div>;
}

export function ScrambleText() {
  const output = useRef<HTMLOutputElement>(null);
  const tween = useRef<gsap.core.Tween>(null);
  useEffect(() => () => { tween.current?.kill(); }, []);
  return <div className="grid w-64 gap-3">
    <button type="button" onClick={() => {
      gsap.registerPlugin(ScrambleTextPlugin);
      tween.current?.revert();
      tween.current = gsap.to(output.current, { scrambleText: { text: '交付完成', chars: '甲乙丙丁' }, duration: 1.2 });
    }}>播放文字扰动</button>
    <output ref={output}>等待交付</output>
  </div>;
}

export function RegisterEffect() {
  const box = useRef<HTMLDivElement>(null);
  const tween = useRef<gsap.core.Tween>(null);
  useEffect(() => () => { tween.current?.kill(); }, []);
  return <div className="grid w-64 gap-3">
    <button type="button" onClick={() => {
      gsap.registerEffect({
        name: 'xizhiPulse', defaults: { duration: 0.25 },
        effect: (targets: gsap.TweenTarget, { duration }: { duration: number }) => gsap.to(targets, { scale: 1.45, duration, repeat: 1, yoyo: true }),
      });
      tween.current?.revert();
      tween.current = gsap.effects.xizhiPulse(box.current);
    }}>注册并播放</button>
    <div ref={box} className="size-8 rounded-full bg-primary" />
  </div>;
}

export function TimelineProgress() {
  const box = useRef<HTMLDivElement>(null);
  const timeline = useRef<gsap.core.Timeline>(null);
  useEffect(() => {
    const playback = gsap.timeline({ paused: true }).to(box.current, { x: 140, duration: 1 })
      .to(box.current, { rotation: 180, duration: 0.6 });
    timeline.current = playback;
    return () => { playback.revert(); timeline.current = null; };
  }, []);
  return <div className="grid w-64 gap-3">
    <input type="range" min={0} max={100} defaultValue={0} aria-label="时间轴进度"
      onChange={(event) => timeline.current?.progress(event.currentTarget.valueAsNumber / 100)} />
    <div ref={box} className="size-8 rounded bg-primary" />
  </div>;
}

export function QuickSetter() {
  const box = useRef<HTMLDivElement>(null);
  const move = useRef<(value: number) => void>(null);
  useEffect(() => {
    const context = gsap.context(() => {
      const setX = gsap.quickSetter(box.current, 'x', 'px');
      move.current = (value) => setX(value);
    });
    return () => { context.revert(); move.current = null; };
  }, []);
  return <div className="grid w-64 gap-3">
    <input type="range" min={0} max={150} defaultValue={0} aria-label="立即设置位移"
      onChange={(event) => move.current?.(event.currentTarget.valueAsNumber)} />
    <div ref={box} className="size-8 rounded bg-primary" />
  </div>;
}

export function TweenControls() {
  const box = useRef<HTMLDivElement>(null);
  const tween = useRef<gsap.core.Tween>(null);
  useEffect(() => {
    const playback = gsap.to(box.current, { x: 145, duration: 1.1, paused: true });
    tween.current = playback;
    return () => { playback.revert(); tween.current = null; };
  }, []);
  return <div className="grid w-64 gap-3">
    <div className="flex flex-wrap gap-3">
      <button type="button" onClick={() => tween.current?.play()}>播放</button>
      <button type="button" onClick={() => tween.current?.pause()}>暂停</button>
      <button type="button" onClick={() => tween.current?.reverse()}>反向</button>
      <button type="button" onClick={() => tween.current?.restart()}>重播</button>
    </div>
    <div ref={box} className="size-8 rounded bg-primary" />
  </div>;
}
