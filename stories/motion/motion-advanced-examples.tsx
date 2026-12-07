import {
  domAnimation, LazyMotion, m, motion, MotionConfig, useAnimationFrame, useDragControls,
  useMotionTemplate, useMotionValue, useMotionValueEvent, usePageInView, useReducedMotion,
  useSpring, useTime, useTransform, useVelocity,
} from 'motion/react';
import { useEffect, useState } from 'react';

export function LazyFeatures() {
  return <LazyMotion features={domAnimation} strict>
    <m.button type="button" whileHover={{ scale: 1.12 }} whileTap={{ scale: 0.85 }}
      className="rounded bg-primary p-3 text-primary-foreground">悬停或按住</m.button>
  </LazyMotion>;
}

export function SharedMotionConfig() {
  const [active, setActive] = useState(false);
  const [slow, setSlow] = useState(false);
  return <MotionConfig transition={{ duration: slow ? 1.3 : 0.25 }}>
    <div className="grid w-64 gap-3">
      <label><input type="checkbox" checked={slow} onChange={(event) => setSlow(event.currentTarget.checked)} /> 慢速播放</label>
      <button type="button" onClick={() => setActive(!active)}>切换两个元素的位置</button>
      <motion.div animate={{ x: active ? 135 : 0 }} className="size-8 rounded bg-primary" />
      <motion.div animate={{ x: active ? 0 : 135 }} className="size-8 rounded-full bg-primary/60" />
    </div>
  </MotionConfig>;
}

export function MotionTemplate() {
  const blur = useSpring(0);
  const filter = useMotionTemplate`blur(${blur}px)`;
  return <div className="grid w-64 gap-3">
    <input type="range" min={0} max={12} defaultValue={0} aria-label="模糊半径"
      onChange={(event) => blur.set(event.currentTarget.valueAsNumber)} />
    <motion.div style={{ filter }} className="rounded bg-muted p-3">组合动态 CSS 值</motion.div>
  </div>;
}

export function MotionValueEvent() {
  const x = useSpring(0);
  const [position, setPosition] = useState(0);
  useMotionValueEvent(x, 'change', (latest) => setPosition(Math.round(latest)));
  return <div className="grid w-64 gap-3">
    <input type="range" min={0} max={160} defaultValue={0} aria-label="目标位置"
      onChange={(event) => x.set(event.currentTarget.valueAsNumber)} />
    <motion.div style={{ x }} className="size-8 rounded bg-primary" />
    <output>当前位置 {position} px</output>
  </div>;
}

export function AnimatedClock() {
  const [playing, setPlaying] = useState(true);
  const time = useTime();
  const rotate = useTransform(time, (latest) => latest / 8);
  return <div className="grid w-48 justify-items-center gap-3">
    <motion.div style={{ rotate: playing ? rotate : 0 }} className="size-9 rounded-lg bg-primary" />
    <button type="button" aria-pressed={playing} onClick={() => setPlaying(!playing)}>{playing ? '停止时钟' : '启动时钟'}</button>
  </div>;
}

export function MeasureVelocity() {
  const x = useMotionValue(0);
  const velocity = useVelocity(x);
  const [speed, setSpeed] = useState(0);
  useMotionValueEvent(velocity, 'change', (latest) => setSpeed(Math.round(latest)));
  return <div className="grid w-64 gap-3">
    <motion.div drag="x" dragConstraints={{ left: 0, right: 150 }} dragMomentum={false} style={{ x }}
      className="size-8 touch-none rounded bg-primary" />
    <output>拖动方块 · {speed} px/s</output>
  </div>;
}

export function AnimationFrame() {
  const [playing, setPlaying] = useState(true);
  const phase = useMotionValue(0);
  useAnimationFrame((_, delta) => {
    if (playing) phase.set((phase.get() + delta) % 1800);
  });
  const x = useTransform(phase, (value) => 72 + 72 * Math.sin(value * Math.PI / 900));
  return <div className="grid w-64 gap-3">
    <motion.div style={{ x }} className="size-8 rounded-full bg-primary" />
    <button type="button" aria-pressed={playing} onClick={() => setPlaying(!playing)}>{playing ? '暂停逐帧更新' : '继续逐帧更新'}</button>
  </div>;
}

export function DragControls() {
  const controls = useDragControls();
  return <div className="grid w-64 gap-3">
    <div className="touch-none rounded border border-border p-3" onPointerDown={(event) => controls.start(event)}>
      按住此区域拖动下面的方块
    </div>
    <motion.div drag="x" dragControls={controls} dragListener={false} dragConstraints={{ left: 0, right: 155 }}
      className="size-8 rounded bg-primary" />
  </div>;
}

export function PageVisibility() {
  const visible = usePageInView();
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!visible) return;
    const timer = setInterval(() => setCount((current) => current + 1), 1000);
    return () => clearInterval(timer);
  }, [visible]);
  return <div className="grid w-64 gap-2">
    <p>切换浏览器标签页，计时会暂停。</p>
    <output>可见时间 {count} 秒</output>
    <button type="button" onClick={() => setCount(0)}>重置计时</button>
  </div>;
}

export function ReducedMotion() {
  const prefersReduced = useReducedMotion();
  const [reduced, setReduced] = useState<boolean | null>(null);
  const [active, setActive] = useState(false);
  const minimal = reduced ?? prefersReduced;
  return <div className="grid w-64 gap-3">
    <label><input type="checkbox" checked={!!minimal} onChange={(event) => setReduced(event.currentTarget.checked)} /> 减少动态效果</label>
    <button type="button" onClick={() => setActive(!active)}>切换状态</button>
    <motion.div animate={{ x: !minimal && active ? 120 : 0, opacity: active ? 0.5 : 1 }}
      className="size-8 rounded bg-primary" />
  </div>;
}

export function SpringTransition() {
  const [active, setActive] = useState(false);
  return <div className="grid w-64 gap-3">
    <button type="button" onClick={() => setActive(!active)}>比较缓动与弹簧</button>
    <motion.div animate={{ x: active ? 145 : 0 }} transition={{ type: 'tween', ease: 'easeInOut', duration: 0.5 }}
      className="size-8 rounded bg-primary" />
    <motion.div animate={{ x: active ? 145 : 0 }} transition={{ type: 'spring', stiffness: 260, damping: 12 }}
      className="size-8 rounded-full bg-primary/60" />
  </div>;
}
