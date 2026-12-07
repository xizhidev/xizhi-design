/// <reference types="vite/client" />

import type { Meta, StoryObj } from "@storybook/react";
import { useRef, useState } from "react";
import { AnimatePresence, LayoutGroup, Reorder, motion, stagger, useAnimate, useInView, useMotionValue, useScroll, useSpring, useTransform } from "motion/react";
import * as advanced from './motion-advanced-examples';
import advancedSource from './motion-advanced-examples.tsx?raw';
import { apiCase } from './api-case';

const tile = "justify-self-start rounded-lg bg-primary px-3 py-2 text-sm text-primary-foreground";

export default { title: "动效/Motion/API 案例", id: "motion-react-api", tags: ["autodocs"] } satisfies Meta;

function MotionExample() {
  const [active, setActive] = useState(false);
  return <motion.button type="button" animate={{ rotate: active ? 90 : 0, x: active ? 112 : 0 }} whileHover={{ scale: 1.12 }} whileTap={{ scale: 0.9 }} onClick={() => setActive(!active)} className={tile}>点按</motion.button>;
}

export const Motion: StoryObj = {
  name: "<motion>",
  render: () => <MotionExample />,
  parameters: { docs: { source: { code: `import { motion } from "motion/react";
import { useState } from "react";

const tile = "justify-self-start rounded-lg bg-primary px-3 py-2 text-sm text-primary-foreground";

export function MotionExample() {
  const [active, setActive] = useState(false);
  return <motion.button type="button" animate={{ rotate: active ? 90 : 0, x: active ? 112 : 0 }} whileHover={{ scale: 1.12 }} whileTap={{ scale: 0.9 }} onClick={() => setActive(!active)} className={tile}>点按</motion.button>;
}`, language: "tsx" } } },
};

function PresenceExample() {
  const [visible, setVisible] = useState(true);
  return <div className="grid min-h-24 gap-3">
    <button type="button" className={tile} onClick={() => setVisible(!visible)}>切换内容</button>
    <AnimatePresence>{visible && <motion.div key="card" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -14 }}>内容可以入场和退场</motion.div>}</AnimatePresence>
  </div>;
}

export const Presence: StoryObj = {
  name: "<AnimatePresence>",
  render: () => <PresenceExample />,
  parameters: { docs: { source: { code: `import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

const tile = "justify-self-start rounded-lg bg-primary px-3 py-2 text-sm text-primary-foreground";

export function PresenceExample() {
  const [visible, setVisible] = useState(true);
  return <div className="grid min-h-24 gap-3">
    <button type="button" className={tile} onClick={() => setVisible(!visible)}>切换内容</button>
    <AnimatePresence>{visible && <motion.div key="card" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -14 }}>内容可以入场和退场</motion.div>}</AnimatePresence>
  </div>;
}`, language: "tsx" } } },
};

function LayoutExample() {
  const [wide, setWide] = useState(false);
  return <motion.button type="button" layout onClick={() => setWide(!wide)} className={tile} style={{ width: wide ? 224 : 96 }}>改变宽度</motion.button>;
}

export const Layout: StoryObj = {
  name: "layout",
  render: () => <LayoutExample />,
  parameters: { docs: { source: { code: `import { motion } from "motion/react";
import { useState } from "react";

const tile = "justify-self-start rounded-lg bg-primary px-3 py-2 text-sm text-primary-foreground";

export function LayoutExample() {
  const [wide, setWide] = useState(false);
  return <motion.button type="button" layout onClick={() => setWide(!wide)} className={tile} style={{ width: wide ? 224 : 96 }}>改变宽度</motion.button>;
}`, language: "tsx" } } },
};

function LayoutGroupExample() {
  const [active, setActive] = useState(0);
  return <LayoutGroup><div className="flex gap-4">{['预览', '源码'].map((label, index) => <button type="button" key={label} className="relative p-2" onClick={() => setActive(index)}>
    {label}{active === index && <motion.span layoutId="underline" className="absolute inset-x-0 bottom-0 h-1 rounded bg-primary" />}
  </button>)}</div></LayoutGroup>;
}

export const LayoutGroupCase: StoryObj = {
  name: "<LayoutGroup> / layoutId",
  render: () => <LayoutGroupExample />,
  parameters: { docs: { source: { code: `import { LayoutGroup, motion } from "motion/react";
import { useState } from "react";

export function LayoutGroupExample() {
  const [active, setActive] = useState(0);
  return <LayoutGroup><div className="flex gap-4">{['预览', '源码'].map((label, index) => <button type="button" key={label} className="relative p-2" onClick={() => setActive(index)}>
    {label}{active === index && <motion.span layoutId="underline" className="absolute inset-x-0 bottom-0 h-1 rounded bg-primary" />}
  </button>)}</div></LayoutGroup>;
}`, language: "tsx" } } },
};

function DragExample() {
  return <motion.button type="button" drag="x" dragConstraints={{ left: 0, right: 160 }} dragElastic={0.15} className={'touch-none ' + tile}>拖动</motion.button>;
}

export const Drag: StoryObj = {
  name: "drag",
  render: () => <DragExample />,
  parameters: { docs: { source: { code: `import { motion } from "motion/react";

const tile = "justify-self-start rounded-lg bg-primary px-3 py-2 text-sm text-primary-foreground";

export function DragExample() {
  return <motion.button type="button" drag="x" dragConstraints={{ left: 0, right: 160 }} dragElastic={0.15} className={'touch-none ' + tile}>拖动</motion.button>;
}`, language: "tsx" } } },
};

function ReorderExample() {
  const [items, setItems] = useState(['待处理', '处理中', '已完成']);
  return <Reorder.Group axis="y" values={items} onReorder={setItems} className="grid w-48 gap-2">
    {items.map((item) => <Reorder.Item key={item} value={item} className={'cursor-grab touch-none ' + tile}>{item}</Reorder.Item>)}
  </Reorder.Group>;
}

export const ReorderCase: StoryObj = {
  name: "<Reorder.Group> / <Reorder.Item>",
  render: () => <ReorderExample />,
  parameters: { docs: { source: { code: `import { Reorder } from "motion/react";
import { useState } from "react";

const tile = "justify-self-start rounded-lg bg-primary px-3 py-2 text-sm text-primary-foreground";

export function ReorderExample() {
  const [items, setItems] = useState(['待处理', '处理中', '已完成']);
  return <Reorder.Group axis="y" values={items} onReorder={setItems} className="grid w-48 gap-2">
    {items.map((item) => <Reorder.Item key={item} value={item} className={'cursor-grab touch-none ' + tile}>{item}</Reorder.Item>)}
  </Reorder.Group>;
}`, language: "tsx" } } },
};

function ScrollExample() {
  const container = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ container });
  return <div className="w-64 max-w-full">
    <motion.div style={{ scaleX: scrollYProgress }} className="h-1 origin-left bg-primary" />
    <div ref={container} className="h-32 overflow-auto rounded border border-border p-3"><p className="h-72">向下滚动，观察顶部进度条。</p><p>滚动到底部</p></div>
  </div>;
}

export const Scroll: StoryObj = {
  name: "useScroll()",
  render: () => <ScrollExample />,
  parameters: { docs: { source: { code: `import { motion, useScroll } from "motion/react";
import { useRef } from "react";

export function ScrollExample() {
  const container = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ container });
  return <div className="w-64 max-w-full">
    <motion.div style={{ scaleX: scrollYProgress }} className="h-1 origin-left bg-primary" />
    <div ref={container} className="h-32 overflow-auto rounded border border-border p-3"><p className="h-72">向下滚动，观察顶部进度条。</p><p>滚动到底部</p></div>
  </div>;
}`, language: "tsx" } } },
};

function AnimateExample() {
  const [scope, animate] = useAnimate();
  return <div ref={scope} className="grid gap-3">
    <button type="button" className={tile} onClick={() => void animate('[data-dot]', { x: [0, 130, 0] }, { duration: 1 })}>播放</button>
    <div data-dot className="size-6 rounded-full bg-primary" />
  </div>;
}

export const Animate: StoryObj = {
  name: "useAnimate()",
  render: () => <AnimateExample />,
  parameters: { docs: { source: { code: `import { useAnimate } from "motion/react";

const tile = "justify-self-start rounded-lg bg-primary px-3 py-2 text-sm text-primary-foreground";

export function AnimateExample() {
  const [scope, animate] = useAnimate();
  return <div ref={scope} className="grid gap-3">
    <button type="button" className={tile} onClick={() => void animate('[data-dot]', { x: [0, 130, 0] }, { duration: 1 })}>播放</button>
    <div data-dot className="size-6 rounded-full bg-primary" />
  </div>;
}`, language: "tsx" } } },
};

function SpringExample() {
  const x = useSpring(0, { stiffness: 160, damping: 12 });
  return <div className="grid gap-3">
    <input aria-label="位移" type="range" min={0} max={160} defaultValue={0} onChange={(event) => x.set(event.currentTarget.valueAsNumber)} />
    <motion.div style={{ x }} className="size-7 rounded-full bg-primary" />
  </div>;
}

export const Spring: StoryObj = {
  name: "useSpring()",
  render: () => <SpringExample />,
  parameters: { docs: { source: { code: `import { motion, useSpring } from "motion/react";

export function SpringExample() {
  const x = useSpring(0, { stiffness: 160, damping: 12 });
  return <div className="grid gap-3">
    <input aria-label="位移" type="range" min={0} max={160} defaultValue={0} onChange={(event) => x.set(event.currentTarget.valueAsNumber)} />
    <motion.div style={{ x }} className="size-7 rounded-full bg-primary" />
  </div>;
}`, language: "tsx" } } },
};

function TransformExample() {
  const x = useMotionValue(0);
  const rotate = useTransform(x, [0, 160], [0, 180]);
  return <div className="grid gap-3">
    <input aria-label="位移与旋转" type="range" min={0} max={160} defaultValue={0} onChange={(event) => x.set(event.currentTarget.valueAsNumber)} />
    <motion.div style={{ x, rotate }} className="size-7 rounded bg-primary" />
  </div>;
}

export const Transform: StoryObj = {
  name: "useTransform()",
  render: () => <TransformExample />,
  parameters: { docs: { source: { code: `import { motion, useMotionValue, useTransform } from "motion/react";

export function TransformExample() {
  const x = useMotionValue(0);
  const rotate = useTransform(x, [0, 160], [0, 180]);
  return <div className="grid gap-3">
    <input aria-label="位移与旋转" type="range" min={0} max={160} defaultValue={0} onChange={(event) => x.set(event.currentTarget.valueAsNumber)} />
    <motion.div style={{ x, rotate }} className="size-7 rounded bg-primary" />
  </div>;
}`, language: "tsx" } } },
};

function SVGExample() {
  const [drawn, setDrawn] = useState(false);
  return <div className="grid gap-3">
    <button type="button" className={tile} onClick={() => setDrawn(!drawn)}>切换描边</button>
    <svg viewBox="0 0 100 48" className="w-48" fill="none" stroke="currentColor" strokeWidth={3}>
      <motion.path d="M8 27 l20 13 60 -31" initial={{ pathLength: 0 }} animate={{ pathLength: drawn ? 1 : 0 }} />
    </svg>
  </div>;
}

export const SVG: StoryObj = {
  name: "pathLength",
  render: () => <SVGExample />,
  parameters: { docs: { source: { code: `import { motion } from "motion/react";
import { useState } from "react";

const tile = "justify-self-start rounded-lg bg-primary px-3 py-2 text-sm text-primary-foreground";

export function SVGExample() {
  const [drawn, setDrawn] = useState(false);
  return <div className="grid gap-3">
    <button type="button" className={tile} onClick={() => setDrawn(!drawn)}>切换描边</button>
    <svg viewBox="0 0 100 48" className="w-48" fill="none" stroke="currentColor" strokeWidth={3}>
      <motion.path d="M8 27 l20 13 60 -31" initial={{ pathLength: 0 }} animate={{ pathLength: drawn ? 1 : 0 }} />
    </svg>
  </div>;
}`, language: "tsx" } } },
};

function VariantsExample() {
  const [open, setOpen] = useState(false);
  return <div className="grid gap-3">
    <button type="button" className={tile} onClick={() => setOpen(!open)}>切换菜单</button>
    <motion.ul initial="closed" animate={open ? 'open' : 'closed'} variants={{ open: { transition: { delayChildren: stagger(0.12) } } }}>
      {['概览', '历史', '设置'].map((label) => <motion.li key={label} variants={{ open: { x: 0, opacity: 1 }, closed: { x: 20, opacity: 0 } }}>{label}</motion.li>)}
    </motion.ul>
  </div>;
}

export const Variants: StoryObj = {
  name: "variants",
  render: () => <VariantsExample />,
  parameters: { docs: { source: { code: `import { motion, stagger } from "motion/react";
import { useState } from "react";

const tile = "justify-self-start rounded-lg bg-primary px-3 py-2 text-sm text-primary-foreground";

export function VariantsExample() {
  const [open, setOpen] = useState(false);
  return <div className="grid gap-3">
    <button type="button" className={tile} onClick={() => setOpen(!open)}>切换菜单</button>
    <motion.ul initial="closed" animate={open ? 'open' : 'closed'} variants={{ open: { transition: { delayChildren: stagger(0.12) } } }}>
      {['概览', '历史', '设置'].map((label) => <motion.li key={label} variants={{ open: { x: 0, opacity: 1 }, closed: { x: 20, opacity: 0 } }}>{label}</motion.li>)}
    </motion.ul>
  </div>;
}`, language: "tsx" } } },
};

function InViewExample() {
  const container = useRef<HTMLDivElement>(null);
  const target = useRef<HTMLDivElement>(null);
  const visible = useInView(target, { root: container });
  return <div ref={container} className="h-32 w-60 overflow-auto rounded border border-border p-3">
    <p className="h-40">向下滚动，触发可见区域动画。</p>
    <motion.div ref={target} animate={{ opacity: visible ? 1 : 0, y: visible ? 0 : 12 }} className={tile}>已进入视口</motion.div>
  </div>;
}

export const InView: StoryObj = {
  name: "useInView()",
  render: () => <InViewExample />,
  parameters: { docs: { source: { code: `import { useInView, motion } from "motion/react";
import { useRef } from "react";

const tile = "justify-self-start rounded-lg bg-primary px-3 py-2 text-sm text-primary-foreground";

export function InViewExample() {
  const container = useRef<HTMLDivElement>(null);
  const target = useRef<HTMLDivElement>(null);
  const visible = useInView(target, { root: container });
  return <div ref={container} className="h-32 w-60 overflow-auto rounded border border-border p-3">
    <p className="h-40">向下滚动，触发可见区域动画。</p>
    <motion.div ref={target} animate={{ opacity: visible ? 1 : 0, y: visible ? 0 : 12 }} className={tile}>已进入视口</motion.div>
  </div>;
}`, language: "tsx" } } },
};

export const LazyFeaturesCase = apiCase('<LazyMotion> / m', 'LazyFeatures', advanced.LazyFeatures, advancedSource);
export const SharedMotionConfigCase = apiCase('<MotionConfig>', 'SharedMotionConfig', advanced.SharedMotionConfig, advancedSource);
export const MotionTemplateCase = apiCase('useMotionTemplate()', 'MotionTemplate', advanced.MotionTemplate, advancedSource);
export const MotionValueEventCase = apiCase('useMotionValueEvent()', 'MotionValueEvent', advanced.MotionValueEvent, advancedSource);
export const AnimatedClockCase = apiCase('useTime()', 'AnimatedClock', advanced.AnimatedClock, advancedSource);
export const MeasureVelocityCase = apiCase('useVelocity()', 'MeasureVelocity', advanced.MeasureVelocity, advancedSource);
export const AnimationFrameCase = apiCase('useAnimationFrame()', 'AnimationFrame', advanced.AnimationFrame, advancedSource);
export const DragControlsCase = apiCase('useDragControls()', 'DragControls', advanced.DragControls, advancedSource);
export const PageVisibilityCase = apiCase('usePageInView()', 'PageVisibility', advanced.PageVisibility, advancedSource);
export const ReducedMotionCase = apiCase('useReducedMotion()', 'ReducedMotion', advanced.ReducedMotion, advancedSource);
export const SpringTransitionCase = apiCase('transition', 'SpringTransition', advanced.SpringTransition, advancedSource);
