/// <reference types="vite/client" />

import type { Meta, StoryObj } from "@storybook/react";
import { animate, createAnimatable, createDraggable, createScope, createSpring, createTimeline, createTimer, splitText, stagger, svg, waapi } from "animejs";
import { ApiDemo } from "./api-demo";
import * as advanced from './anime-advanced-examples';
import advancedSource from './anime-advanced-examples.tsx?raw';
import { apiCase } from './api-case';

export default { title: "动效/Anime.js/动画接口案例", id: "motion-anime-api", tags: ["autodocs"] } satisfies Meta;

export const Animate: StoryObj = {
  name: "animate()",
  render: () => <ApiDemo setup={(stage: HTMLDivElement) => {
    const a = stage.querySelector<HTMLElement>('[data-demo="a"]')!;
    const animation = animate(a, { x: 120, rotate: 90, duration: 800 });
    return () => { animation.revert(); };
  }} />,
  parameters: { docs: { source: { code: `import { useLayoutEffect, useRef } from "react";
import { animate } from "animejs";

export function setup(stage: HTMLDivElement) {
  const a = stage.querySelector<HTMLElement>('[data-demo="a"]')!;
  const animation = animate(a, { x: 120, rotate: 90, duration: 800 });
  return () => { animation.revert(); };
}

// 在 React 中调用 setup，并在卸载时执行返回的清理函数。
export function Example() {
  const stage = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    if (stage.current) return setup(stage.current);
  }, []);
  return (
    <div ref={stage} style={{ width: 300 }}>
      <div data-demo="a" style={{ width: 28, height: 28, background: 'currentColor' }} />
      <div data-demo="b" style={{ width: 28, height: 28, borderRadius: '50%', background: 'currentColor' }} />
      <output data-demo="output" />
    </div>
  );
}`, language: "tsx" } } },
};

export const Timer: StoryObj = {
  name: "createTimer()",
  render: () => <ApiDemo setup={(stage: HTMLDivElement) => {
    const output = stage.querySelector<HTMLElement>('[data-demo="output"]')!;
    const timer = createTimer({ duration: 1000, onUpdate: (self) => { output.textContent = Math.round(self.currentTime) + ' 毫秒'; } });
    return () => { timer.revert(); };
  }} />,
  parameters: { docs: { source: { code: `import { useLayoutEffect, useRef } from "react";
import { createTimer } from "animejs";

export function setup(stage: HTMLDivElement) {
  const output = stage.querySelector<HTMLElement>('[data-demo="output"]')!;
  const timer = createTimer({ duration: 1000, onUpdate: (self) => { output.textContent = Math.round(self.currentTime) + ' 毫秒'; } });
  return () => { timer.revert(); };
}

// 在 React 中调用 setup，并在卸载时执行返回的清理函数。
export function Example() {
  const stage = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    if (stage.current) return setup(stage.current);
  }, []);
  return (
    <div ref={stage} style={{ width: 300 }}>
      <div data-demo="a" style={{ width: 28, height: 28, background: 'currentColor' }} />
      <div data-demo="b" style={{ width: 28, height: 28, borderRadius: '50%', background: 'currentColor' }} />
      <output data-demo="output" />
    </div>
  );
}`, language: "tsx" } } },
};

export const Timeline: StoryObj = {
  name: "createTimeline()",
  render: () => <ApiDemo setup={(stage: HTMLDivElement) => {
    const a = stage.querySelector<HTMLElement>('[data-demo="a"]')!;
    const b = stage.querySelector<HTMLElement>('[data-demo="b"]')!;
    const timeline = createTimeline().add(a, { x: 100, duration: 500 }).add(b, { x: 140, duration: 500 }, '-=200');
    return () => { timeline.revert(); };
  }} />,
  parameters: { docs: { source: { code: `import { useLayoutEffect, useRef } from "react";
import { createTimeline } from "animejs";

export function setup(stage: HTMLDivElement) {
  const a = stage.querySelector<HTMLElement>('[data-demo="a"]')!;
  const b = stage.querySelector<HTMLElement>('[data-demo="b"]')!;
  const timeline = createTimeline().add(a, { x: 100, duration: 500 }).add(b, { x: 140, duration: 500 }, '-=200');
  return () => { timeline.revert(); };
}

// 在 React 中调用 setup，并在卸载时执行返回的清理函数。
export function Example() {
  const stage = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    if (stage.current) return setup(stage.current);
  }, []);
  return (
    <div ref={stage} style={{ width: 300 }}>
      <div data-demo="a" style={{ width: 28, height: 28, background: 'currentColor' }} />
      <div data-demo="b" style={{ width: 28, height: 28, borderRadius: '50%', background: 'currentColor' }} />
      <output data-demo="output" />
    </div>
  );
}`, language: "tsx" } } },
};

export const Stagger: StoryObj = {
  name: "stagger()",
  render: () => <ApiDemo setup={(stage: HTMLDivElement) => {
    const a = stage.querySelector<HTMLElement>('[data-demo="a"]')!;
    const b = stage.querySelector<HTMLElement>('[data-demo="b"]')!;
    const animation = animate([a, b], { x: 120, delay: stagger(220), duration: 650 });
    return () => { animation.revert(); };
  }} />,
  parameters: { docs: { source: { code: `import { useLayoutEffect, useRef } from "react";
import { animate, stagger } from "animejs";

export function setup(stage: HTMLDivElement) {
  const a = stage.querySelector<HTMLElement>('[data-demo="a"]')!;
  const b = stage.querySelector<HTMLElement>('[data-demo="b"]')!;
  const animation = animate([a, b], { x: 120, delay: stagger(220), duration: 650 });
  return () => { animation.revert(); };
}

// 在 React 中调用 setup，并在卸载时执行返回的清理函数。
export function Example() {
  const stage = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    if (stage.current) return setup(stage.current);
  }, []);
  return (
    <div ref={stage} style={{ width: 300 }}>
      <div data-demo="a" style={{ width: 28, height: 28, background: 'currentColor' }} />
      <div data-demo="b" style={{ width: 28, height: 28, borderRadius: '50%', background: 'currentColor' }} />
      <output data-demo="output" />
    </div>
  );
}`, language: "tsx" } } },
};

export const Waapi: StoryObj = {
  name: "waapi.animate()",
  render: () => <ApiDemo setup={(stage: HTMLDivElement) => {
    const a = stage.querySelector<HTMLElement>('[data-demo="a"]')!;
    const animation = waapi.animate(a, { translateX: '120px', opacity: 0.35, duration: 800 });
    return () => { animation.revert(); };
  }} />,
  parameters: { docs: { source: { code: `import { useLayoutEffect, useRef } from "react";
import { waapi } from "animejs";

export function setup(stage: HTMLDivElement) {
  const a = stage.querySelector<HTMLElement>('[data-demo="a"]')!;
  const animation = waapi.animate(a, { translateX: '120px', opacity: 0.35, duration: 800 });
  return () => { animation.revert(); };
}

// 在 React 中调用 setup，并在卸载时执行返回的清理函数。
export function Example() {
  const stage = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    if (stage.current) return setup(stage.current);
  }, []);
  return (
    <div ref={stage} style={{ width: 300 }}>
      <div data-demo="a" style={{ width: 28, height: 28, background: 'currentColor' }} />
      <div data-demo="b" style={{ width: 28, height: 28, borderRadius: '50%', background: 'currentColor' }} />
      <output data-demo="output" />
    </div>
  );
}`, language: "tsx" } } },
};

export const Spring: StoryObj = {
  name: "createSpring()",
  render: () => <ApiDemo setup={(stage: HTMLDivElement) => {
    const a = stage.querySelector<HTMLElement>('[data-demo="a"]')!;
    const animation = animate(a, { x: 120, ease: createSpring({ stiffness: 160, damping: 8 }) });
    return () => { animation.revert(); };
  }} />,
  parameters: { docs: { source: { code: `import { useLayoutEffect, useRef } from "react";
import { animate, createSpring } from "animejs";

export function setup(stage: HTMLDivElement) {
  const a = stage.querySelector<HTMLElement>('[data-demo="a"]')!;
  const animation = animate(a, { x: 120, ease: createSpring({ stiffness: 160, damping: 8 }) });
  return () => { animation.revert(); };
}

// 在 React 中调用 setup，并在卸载时执行返回的清理函数。
export function Example() {
  const stage = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    if (stage.current) return setup(stage.current);
  }, []);
  return (
    <div ref={stage} style={{ width: 300 }}>
      <div data-demo="a" style={{ width: 28, height: 28, background: 'currentColor' }} />
      <div data-demo="b" style={{ width: 28, height: 28, borderRadius: '50%', background: 'currentColor' }} />
      <output data-demo="output" />
    </div>
  );
}`, language: "tsx" } } },
};

export const Animatable: StoryObj = {
  name: "createAnimatable()",
  render: () => <ApiDemo setup={(stage: HTMLDivElement) => {
    const a = stage.querySelector<HTMLElement>('[data-demo="a"]')!;
    const output = stage.querySelector<HTMLElement>('[data-demo="output"]')!;
    const item = createAnimatable(a, { x: 500 });
    const move = (event: PointerEvent) => item.x(Math.max(0, event.clientX - stage.getBoundingClientRect().left - 32));
    stage.addEventListener('pointermove', move);
    output.textContent = '移动鼠标，方块跟随';
    return () => { stage.removeEventListener('pointermove', move); item.revert(); };
  }} />,
  parameters: { docs: { source: { code: `import { useLayoutEffect, useRef } from "react";
import { createAnimatable } from "animejs";

export function setup(stage: HTMLDivElement) {
  const a = stage.querySelector<HTMLElement>('[data-demo="a"]')!;
  const output = stage.querySelector<HTMLElement>('[data-demo="output"]')!;
  const item = createAnimatable(a, { x: 500 });
  const move = (event: PointerEvent) => item.x(Math.max(0, event.clientX - stage.getBoundingClientRect().left - 32));
  stage.addEventListener('pointermove', move);
  output.textContent = '移动鼠标，方块跟随';
  return () => { stage.removeEventListener('pointermove', move); item.revert(); };
}

// 在 React 中调用 setup，并在卸载时执行返回的清理函数。
export function Example() {
  const stage = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    if (stage.current) return setup(stage.current);
  }, []);
  return (
    <div ref={stage} style={{ width: 300 }}>
      <div data-demo="a" style={{ width: 28, height: 28, background: 'currentColor' }} />
      <div data-demo="b" style={{ width: 28, height: 28, borderRadius: '50%', background: 'currentColor' }} />
      <output data-demo="output" />
    </div>
  );
}`, language: "tsx" } } },
};

export const DraggableCase: StoryObj = {
  name: "createDraggable()",
  render: () => <ApiDemo setup={(stage: HTMLDivElement) => {
    const a = stage.querySelector<HTMLElement>('[data-demo="a"]')!;
    const output = stage.querySelector<HTMLElement>('[data-demo="output"]')!;
    const item = createDraggable(a, { container: stage, y: false });
    output.textContent = '按住方块水平拖动';
    return () => { item.revert(); };
  }} />,
  parameters: { docs: { source: { code: `import { useLayoutEffect, useRef } from "react";
import { createDraggable } from "animejs";

export function setup(stage: HTMLDivElement) {
  const a = stage.querySelector<HTMLElement>('[data-demo="a"]')!;
  const output = stage.querySelector<HTMLElement>('[data-demo="output"]')!;
  const item = createDraggable(a, { container: stage, y: false });
  output.textContent = '按住方块水平拖动';
  return () => { item.revert(); };
}

// 在 React 中调用 setup，并在卸载时执行返回的清理函数。
export function Example() {
  const stage = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    if (stage.current) return setup(stage.current);
  }, []);
  return (
    <div ref={stage} style={{ width: 300 }}>
      <div data-demo="a" style={{ width: 28, height: 28, background: 'currentColor' }} />
      <div data-demo="b" style={{ width: 28, height: 28, borderRadius: '50%', background: 'currentColor' }} />
      <output data-demo="output" />
    </div>
  );
}`, language: "tsx" } } },
};

export const Scope: StoryObj = {
  name: "createScope()",
  render: () => <ApiDemo setup={(stage: HTMLDivElement) => {
    const a = stage.querySelector<HTMLElement>('[data-demo="a"]')!;
    const scope = createScope({ root: stage }).add(() => { animate(a, { x: 120, duration: 720 }); });
    return () => { scope.revert(); };
  }} />,
  parameters: { docs: { source: { code: `import { useLayoutEffect, useRef } from "react";
import { createScope, animate } from "animejs";

export function setup(stage: HTMLDivElement) {
  const a = stage.querySelector<HTMLElement>('[data-demo="a"]')!;
  const scope = createScope({ root: stage }).add(() => { animate(a, { x: 120, duration: 720 }); });
  return () => { scope.revert(); };
}

// 在 React 中调用 setup，并在卸载时执行返回的清理函数。
export function Example() {
  const stage = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    if (stage.current) return setup(stage.current);
  }, []);
  return (
    <div ref={stage} style={{ width: 300 }}>
      <div data-demo="a" style={{ width: 28, height: 28, background: 'currentColor' }} />
      <div data-demo="b" style={{ width: 28, height: 28, borderRadius: '50%', background: 'currentColor' }} />
      <output data-demo="output" />
    </div>
  );
}`, language: "tsx" } } },
};

export const SplitTextCase: StoryObj = {
  name: "splitText()",
  render: () => <ApiDemo setup={(stage: HTMLDivElement) => {
    const output = stage.querySelector<HTMLElement>('[data-demo="output"]')!;
    output.textContent = '逐字入场示例';
    const split = splitText(output, { chars: true });
    const animation = animate(split.chars, { y: [12, 0], opacity: [0, 1], delay: stagger(85) });
    return () => { animation.revert(); split.revert(); };
  }} />,
  parameters: { docs: { source: { code: `import { useLayoutEffect, useRef } from "react";
import { splitText, animate, stagger } from "animejs";

export function setup(stage: HTMLDivElement) {
  const output = stage.querySelector<HTMLElement>('[data-demo="output"]')!;
  output.textContent = '逐字入场示例';
  const split = splitText(output, { chars: true });
  const animation = animate(split.chars, { y: [12, 0], opacity: [0, 1], delay: stagger(85) });
  return () => { animation.revert(); split.revert(); };
}

// 在 React 中调用 setup，并在卸载时执行返回的清理函数。
export function Example() {
  const stage = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    if (stage.current) return setup(stage.current);
  }, []);
  return (
    <div ref={stage} style={{ width: 300 }}>
      <div data-demo="a" style={{ width: 28, height: 28, background: 'currentColor' }} />
      <div data-demo="b" style={{ width: 28, height: 28, borderRadius: '50%', background: 'currentColor' }} />
      <output data-demo="output" />
    </div>
  );
}`, language: "tsx" } } },
};

export const Draw: StoryObj = {
  name: "svg.createDrawable()",
  render: () => <ApiDemo setup={(stage: HTMLDivElement) => {
    const output = stage.querySelector<HTMLElement>('[data-demo="output"]')!;
    output.innerHTML = '<svg viewBox="0 0 120 56" width="180" fill="none" stroke="currentColor" stroke-width="3"><path d="M8 30 L28 45 L100 10"/><line x1="28" y1="51" x2="98" y2="51"/></svg>';
    const drawables = svg.createDrawable(Array.from(output.querySelectorAll('path, line')));
    const animation = animate(drawables, { draw: ['0 0', '0 1', '1 1'], delay: stagger(100), duration: 2000 });
    return () => { animation.revert(); };
  }} />,
  parameters: { docs: { source: { code: `import { useLayoutEffect, useRef } from "react";
import { animate, svg, stagger } from "animejs";

export function setup(stage: HTMLDivElement) {
  const output = stage.querySelector<HTMLElement>('[data-demo="output"]')!;
  output.innerHTML = '<svg viewBox="0 0 120 56" width="180" fill="none" stroke="currentColor" stroke-width="3"><path d="M8 30 L28 45 L100 10"/><line x1="28" y1="51" x2="98" y2="51"/></svg>';
  const drawables = svg.createDrawable(Array.from(output.querySelectorAll('path, line')));
  const animation = animate(drawables, { draw: ['0 0', '0 1', '1 1'], delay: stagger(100), duration: 2000 });
  return () => { animation.revert(); };
}

// 在 React 中调用 setup，并在卸载时执行返回的清理函数。
export function Example() {
  const stage = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    if (stage.current) return setup(stage.current);
  }, []);
  return (
    <div ref={stage} style={{ width: 300 }}>
      <div data-demo="a" style={{ width: 28, height: 28, background: 'currentColor' }} />
      <div data-demo="b" style={{ width: 28, height: 28, borderRadius: '50%', background: 'currentColor' }} />
      <output data-demo="output" />
    </div>
  );
}`, language: "tsx" } } },
};

export const Morph: StoryObj = {
  name: "svg.morphTo()",
  render: () => <ApiDemo setup={(stage: HTMLDivElement) => {
    const output = stage.querySelector<HTMLElement>('[data-demo="output"]')!;
    output.innerHTML = '<svg viewBox="0 0 120 56" width="180" fill="none" stroke="currentColor"><path d="M6 46 L32 8 L58 46 Z"/><path d="M64 46 L90 8 L114 46 L68 27 Z" opacity=".25"/></svg>';
    const [shape, target] = output.querySelectorAll('path');
    const animation = animate(shape, { d: svg.morphTo(target), duration: 1000, alternate: true, loop: 1 });
    return () => { animation.revert(); };
  }} />,
  parameters: { docs: { source: { code: `import { useLayoutEffect, useRef } from "react";
import { animate, svg } from "animejs";

export function setup(stage: HTMLDivElement) {
  const output = stage.querySelector<HTMLElement>('[data-demo="output"]')!;
  output.innerHTML = '<svg viewBox="0 0 120 56" width="180" fill="none" stroke="currentColor"><path d="M6 46 L32 8 L58 46 Z"/><path d="M64 46 L90 8 L114 46 L68 27 Z" opacity=".25"/></svg>';
  const [shape, target] = output.querySelectorAll('path');
  const animation = animate(shape, { d: svg.morphTo(target), duration: 1000, alternate: true, loop: 1 });
  return () => { animation.revert(); };
}

// 在 React 中调用 setup，并在卸载时执行返回的清理函数。
export function Example() {
  const stage = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    if (stage.current) return setup(stage.current);
  }, []);
  return (
    <div ref={stage} style={{ width: 300 }}>
      <div data-demo="a" style={{ width: 28, height: 28, background: 'currentColor' }} />
      <div data-demo="b" style={{ width: 28, height: 28, borderRadius: '50%', background: 'currentColor' }} />
      <output data-demo="output" />
    </div>
  );
}`, language: "tsx" } } },
};

export const MotionPath: StoryObj = {
  name: "svg.createMotionPath()",
  render: () => <ApiDemo setup={(stage: HTMLDivElement) => {
    const output = stage.querySelector<HTMLElement>('[data-demo="output"]')!;
    output.innerHTML = '<svg viewBox="0 0 180 62" width="180" fill="none" stroke="currentColor"><path d="M8 44 Q48 1 94 38 T170 18" opacity=".4"/><circle r="5" fill="currentColor"/></svg>';
    const path = output.querySelector('path')!;
    const dot = output.querySelector('circle')!;
    const { translateX, translateY } = svg.createMotionPath(path);
    const animation = animate(dot, { translateX, translateY, duration: 1300 });
    return () => { animation.revert(); };
  }} />,
  parameters: { docs: { source: { code: `import { useLayoutEffect, useRef } from "react";
import { animate, svg } from "animejs";

export function setup(stage: HTMLDivElement) {
  const output = stage.querySelector<HTMLElement>('[data-demo="output"]')!;
  output.innerHTML = '<svg viewBox="0 0 180 62" width="180" fill="none" stroke="currentColor"><path d="M8 44 Q48 1 94 38 T170 18" opacity=".4"/><circle r="5" fill="currentColor"/></svg>';
  const path = output.querySelector('path')!;
  const dot = output.querySelector('circle')!;
  const { translateX, translateY } = svg.createMotionPath(path);
  const animation = animate(dot, { translateX, translateY, duration: 1300 });
  return () => { animation.revert(); };
}

// 在 React 中调用 setup，并在卸载时执行返回的清理函数。
export function Example() {
  const stage = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    if (stage.current) return setup(stage.current);
  }, []);
  return (
    <div ref={stage} style={{ width: 300 }}>
      <div data-demo="a" style={{ width: 28, height: 28, background: 'currentColor' }} />
      <div data-demo="b" style={{ width: 28, height: 28, borderRadius: '50%', background: 'currentColor' }} />
      <output data-demo="output" />
    </div>
  );
}`, language: "tsx" } } },
};

export const LayoutUpdateCase = apiCase('createLayout() / layout.update()', 'LayoutUpdate', advanced.LayoutUpdate, advancedSource);
export const ScrollObserverCase = apiCase('onScroll()', 'ScrollObserver', advanced.ScrollObserver, advancedSource);
export const TimelineSeekCase = apiCase('timeline.seek()', 'TimelineSeek', advanced.TimelineSeek, advancedSource);
export const TimelineLabelsCase = apiCase('timeline.label()', 'TimelineLabels', advanced.TimelineLabels, advancedSource);
export const AnimationKeyframesCase = apiCase('animate() / keyframes', 'AnimationKeyframes', advanced.AnimationKeyframes, advancedSource);
export const ClampAndSnapCase = apiCase('utils.clamp() / utils.snap()', 'ClampAndSnap', advanced.ClampAndSnap, advancedSource);
export const PlaybackControlsCase = apiCase('animation.play() / pause() / reverse()', 'PlaybackControls', advanced.PlaybackControls, advancedSource);
export const SvgWaveCase = apiCase('animate() / SVG attributes', 'SvgWave', advanced.SvgWave, advancedSource);
