/// <reference types="vite/client" />

import type { Meta, StoryObj } from "@storybook/react";
import { gsap } from "gsap";
import { ApiDemo } from "./api-demo";
import * as advanced from './gsap-advanced-examples';
import advancedSource from './gsap-advanced-examples.tsx?raw';
import { apiCase } from './api-case';

export default { title: "动效/GSAP/动画接口案例", id: "motion-gsap-api", tags: ["autodocs"] } satisfies Meta;

import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { Draggable } from "gsap/Draggable";
import { SplitText } from "gsap/SplitText";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(DrawSVGPlugin, MotionPathPlugin, Draggable, SplitText, ScrollTrigger);

export const To: StoryObj = {
  name: "gsap.to()",
  render: () => <ApiDemo setup={(stage: HTMLDivElement) => {
    const a = stage.querySelector<HTMLElement>('[data-demo="a"]')!;
    const context = gsap.context(() => {
      gsap.to(a, { x: 120, rotation: 90, duration: 0.8 });
    }, stage);
    return () => context.revert();
  }} />,
  parameters: { docs: { source: { code: `import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";

export function setup(stage: HTMLDivElement) {
  const a = stage.querySelector<HTMLElement>('[data-demo="a"]')!;
  const context = gsap.context(() => {
    gsap.to(a, { x: 120, rotation: 90, duration: 0.8 });
  }, stage);
  return () => context.revert();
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

export const From: StoryObj = {
  name: "gsap.from()",
  render: () => <ApiDemo setup={(stage: HTMLDivElement) => {
    const a = stage.querySelector<HTMLElement>('[data-demo="a"]')!;
    const context = gsap.context(() => {
      gsap.from(a, { x: 120, opacity: 0, duration: 0.8 });
    }, stage);
    return () => context.revert();
  }} />,
  parameters: { docs: { source: { code: `import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";

export function setup(stage: HTMLDivElement) {
  const a = stage.querySelector<HTMLElement>('[data-demo="a"]')!;
  const context = gsap.context(() => {
    gsap.from(a, { x: 120, opacity: 0, duration: 0.8 });
  }, stage);
  return () => context.revert();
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

export const FromTo: StoryObj = {
  name: "gsap.fromTo()",
  render: () => <ApiDemo setup={(stage: HTMLDivElement) => {
    const a = stage.querySelector<HTMLElement>('[data-demo="a"]')!;
    const context = gsap.context(() => {
      gsap.fromTo(a, { x: 20, scale: 0.6 }, { x: 150, scale: 1, duration: 0.8 });
    }, stage);
    return () => context.revert();
  }} />,
  parameters: { docs: { source: { code: `import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";

export function setup(stage: HTMLDivElement) {
  const a = stage.querySelector<HTMLElement>('[data-demo="a"]')!;
  const context = gsap.context(() => {
    gsap.fromTo(a, { x: 20, scale: 0.6 }, { x: 150, scale: 1, duration: 0.8 });
  }, stage);
  return () => context.revert();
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

export const Set: StoryObj = {
  name: "gsap.set()",
  render: () => <ApiDemo setup={(stage: HTMLDivElement) => {
    const a = stage.querySelector<HTMLElement>('[data-demo="a"]')!;
    const output = stage.querySelector<HTMLElement>('[data-demo="output"]')!;
    const context = gsap.context(() => {
      gsap.set(a, { x: 80 });
      output.textContent = '立即设置位置';
    }, stage);
    return () => context.revert();
  }} />,
  parameters: { docs: { source: { code: `import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";

export function setup(stage: HTMLDivElement) {
  const a = stage.querySelector<HTMLElement>('[data-demo="a"]')!;
  const output = stage.querySelector<HTMLElement>('[data-demo="output"]')!;
  const context = gsap.context(() => {
    gsap.set(a, { x: 80 });
    output.textContent = '立即设置位置';
  }, stage);
  return () => context.revert();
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
  name: "gsap.timeline()",
  render: () => <ApiDemo setup={(stage: HTMLDivElement) => {
    const a = stage.querySelector<HTMLElement>('[data-demo="a"]')!;
    const b = stage.querySelector<HTMLElement>('[data-demo="b"]')!;
    const context = gsap.context(() => {
      gsap.timeline().to(a, { x: 90, duration: 0.5 }).to(b, { x: 140, duration: 0.6 }, '-=0.2');
    }, stage);
    return () => context.revert();
  }} />,
  parameters: { docs: { source: { code: `import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";

export function setup(stage: HTMLDivElement) {
  const a = stage.querySelector<HTMLElement>('[data-demo="a"]')!;
  const b = stage.querySelector<HTMLElement>('[data-demo="b"]')!;
  const context = gsap.context(() => {
    gsap.timeline().to(a, { x: 90, duration: 0.5 }).to(b, { x: 140, duration: 0.6 }, '-=0.2');
  }, stage);
  return () => context.revert();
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
  name: "stagger",
  render: () => <ApiDemo setup={(stage: HTMLDivElement) => {
    const a = stage.querySelector<HTMLElement>('[data-demo="a"]')!;
    const b = stage.querySelector<HTMLElement>('[data-demo="b"]')!;
    const context = gsap.context(() => {
      gsap.to([a, b], { x: 120, duration: 0.6, stagger: 0.2 });
    }, stage);
    return () => context.revert();
  }} />,
  parameters: { docs: { source: { code: `import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";

export function setup(stage: HTMLDivElement) {
  const a = stage.querySelector<HTMLElement>('[data-demo="a"]')!;
  const b = stage.querySelector<HTMLElement>('[data-demo="b"]')!;
  const context = gsap.context(() => {
    gsap.to([a, b], { x: 120, duration: 0.6, stagger: 0.2 });
  }, stage);
  return () => context.revert();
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

export const Keyframes: StoryObj = {
  name: "keyframes",
  render: () => <ApiDemo setup={(stage: HTMLDivElement) => {
    const a = stage.querySelector<HTMLElement>('[data-demo="a"]')!;
    const context = gsap.context(() => {
      gsap.to(a, { duration: 1.3, keyframes: [{ x: 70, rotation: 45 }, { x: 125, rotation: 90 }, { x: 0, rotation: 0 }] });
    }, stage);
    return () => context.revert();
  }} />,
  parameters: { docs: { source: { code: `import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";

export function setup(stage: HTMLDivElement) {
  const a = stage.querySelector<HTMLElement>('[data-demo="a"]')!;
  const context = gsap.context(() => {
    gsap.to(a, { duration: 1.3, keyframes: [{ x: 70, rotation: 45 }, { x: 125, rotation: 90 }, { x: 0, rotation: 0 }] });
  }, stage);
  return () => context.revert();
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

export const Repeat: StoryObj = {
  name: "repeat / yoyo",
  render: () => <ApiDemo setup={(stage: HTMLDivElement) => {
    const a = stage.querySelector<HTMLElement>('[data-demo="a"]')!;
    const context = gsap.context(() => {
      gsap.to(a, { x: 130, duration: 0.45, repeat: 3, yoyo: true });
    }, stage);
    return () => context.revert();
  }} />,
  parameters: { docs: { source: { code: `import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";

export function setup(stage: HTMLDivElement) {
  const a = stage.querySelector<HTMLElement>('[data-demo="a"]')!;
  const context = gsap.context(() => {
    gsap.to(a, { x: 130, duration: 0.45, repeat: 3, yoyo: true });
  }, stage);
  return () => context.revert();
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

export const QuickTo: StoryObj = {
  name: "gsap.quickTo()",
  render: () => <ApiDemo setup={(stage: HTMLDivElement) => {
    const a = stage.querySelector<HTMLElement>('[data-demo="a"]')!;
    const output = stage.querySelector<HTMLElement>('[data-demo="output"]')!;
    const context = gsap.context(() => {
      const setX = gsap.quickTo(a, 'x', { duration: 0.4 });
      const move = (event: PointerEvent) => setX(Math.max(0, event.clientX - stage.getBoundingClientRect().left - 32));
      stage.addEventListener('pointermove', move);
      output.textContent = '移动鼠标，方块跟随';
      return () => stage.removeEventListener('pointermove', move);
    }, stage);
    return () => context.revert();
  }} />,
  parameters: { docs: { source: { code: `import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";

export function setup(stage: HTMLDivElement) {
  const a = stage.querySelector<HTMLElement>('[data-demo="a"]')!;
  const output = stage.querySelector<HTMLElement>('[data-demo="output"]')!;
  const context = gsap.context(() => {
    const setX = gsap.quickTo(a, 'x', { duration: 0.4 });
    const move = (event: PointerEvent) => setX(Math.max(0, event.clientX - stage.getBoundingClientRect().left - 32));
    stage.addEventListener('pointermove', move);
    output.textContent = '移动鼠标，方块跟随';
    return () => stage.removeEventListener('pointermove', move);
  }, stage);
  return () => context.revert();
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

export const ParseEase: StoryObj = {
  name: "gsap.parseEase()",
  render: () => <ApiDemo setup={(stage: HTMLDivElement) => {
    const a = stage.querySelector<HTMLElement>('[data-demo="a"]')!;
    const output = stage.querySelector<HTMLElement>('[data-demo="output"]')!;
    const context = gsap.context(() => {
      const ease = gsap.parseEase('bounce.out');
      output.textContent = '在一半时间处的进度：' + ease(0.5).toFixed(2);
      gsap.to(a, { x: 120, ease, duration: 1 });
    }, stage);
    return () => context.revert();
  }} />,
  parameters: { docs: { source: { code: `import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";

export function setup(stage: HTMLDivElement) {
  const a = stage.querySelector<HTMLElement>('[data-demo="a"]')!;
  const output = stage.querySelector<HTMLElement>('[data-demo="output"]')!;
  const context = gsap.context(() => {
    const ease = gsap.parseEase('bounce.out');
    output.textContent = '在一半时间处的进度：' + ease(0.5).toFixed(2);
    gsap.to(a, { x: 120, ease, duration: 1 });
  }, stage);
  return () => context.revert();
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

export const MatchMedia: StoryObj = {
  name: "gsap.matchMedia()",
  render: () => <ApiDemo setup={(stage: HTMLDivElement) => {
    const a = stage.querySelector<HTMLElement>('[data-demo="a"]')!;
    const context = gsap.context(() => {
      const media = gsap.matchMedia();
      media.add('(prefers-reduced-motion: no-preference)', () => { gsap.to(a, { x: 120, duration: 0.8 }); });
      media.add('(prefers-reduced-motion: reduce)', () => { gsap.set(a, { x: 120 }); });
      return () => media.revert();
    }, stage);
    return () => context.revert();
  }} />,
  parameters: { docs: { source: { code: `import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";

export function setup(stage: HTMLDivElement) {
  const a = stage.querySelector<HTMLElement>('[data-demo="a"]')!;
  const context = gsap.context(() => {
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => { gsap.to(a, { x: 120, duration: 0.8 }); });
    media.add('(prefers-reduced-motion: reduce)', () => { gsap.set(a, { x: 120 }); });
    return () => media.revert();
  }, stage);
  return () => context.revert();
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

export const DrawSvg: StoryObj = {
  name: "DrawSVGPlugin",
  render: () => <ApiDemo setup={(stage: HTMLDivElement) => {
    const output = stage.querySelector<HTMLElement>('[data-demo="output"]')!;
    const context = gsap.context(() => {
      output.innerHTML = '<svg viewBox="0 0 120 56" width="180" fill="none" stroke="currentColor" stroke-width="3"><path d="M8 30 L28 45 L100 10"/></svg>';
      gsap.from(output.querySelector('path'), { drawSVG: 0, duration: 1 });
    }, stage);
    return () => context.revert();
  }} />,
  parameters: { docs: { source: { code: `import { useLayoutEffect, useRef } from "react";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { gsap } from "gsap";

gsap.registerPlugin(DrawSVGPlugin);

export function setup(stage: HTMLDivElement) {
  const output = stage.querySelector<HTMLElement>('[data-demo="output"]')!;
  const context = gsap.context(() => {
    output.innerHTML = '<svg viewBox="0 0 120 56" width="180" fill="none" stroke="currentColor" stroke-width="3"><path d="M8 30 L28 45 L100 10"/></svg>';
    gsap.from(output.querySelector('path'), { drawSVG: 0, duration: 1 });
  }, stage);
  return () => context.revert();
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
  name: "MotionPathPlugin",
  render: () => <ApiDemo setup={(stage: HTMLDivElement) => {
    const output = stage.querySelector<HTMLElement>('[data-demo="output"]')!;
    const context = gsap.context(() => {
      output.innerHTML = '<svg viewBox="0 0 180 62" width="180" fill="none" stroke="currentColor"><path d="M8 44 Q48 1 94 38 T170 18" opacity=".4"/><circle r="5" fill="currentColor"/></svg>';
      const path = output.querySelector('path')!;
      gsap.to(output.querySelector('circle'), { motionPath: { path }, duration: 1.25 });
    }, stage);
    return () => context.revert();
  }} />,
  parameters: { docs: { source: { code: `import { useLayoutEffect, useRef } from "react";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { gsap } from "gsap";

gsap.registerPlugin(MotionPathPlugin);

export function setup(stage: HTMLDivElement) {
  const output = stage.querySelector<HTMLElement>('[data-demo="output"]')!;
  const context = gsap.context(() => {
    output.innerHTML = '<svg viewBox="0 0 180 62" width="180" fill="none" stroke="currentColor"><path d="M8 44 Q48 1 94 38 T170 18" opacity=".4"/><circle r="5" fill="currentColor"/></svg>';
    const path = output.querySelector('path')!;
    gsap.to(output.querySelector('circle'), { motionPath: { path }, duration: 1.25 });
  }, stage);
  return () => context.revert();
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
  name: "Draggable.create()",
  render: () => <ApiDemo setup={(stage: HTMLDivElement) => {
    const a = stage.querySelector<HTMLElement>('[data-demo="a"]')!;
    const output = stage.querySelector<HTMLElement>('[data-demo="output"]')!;
    const context = gsap.context(() => {
      output.textContent = '按住方块水平拖动';
      const [item] = Draggable.create(a, { type: 'x', bounds: stage });
      return () => item.kill();
    }, stage);
    return () => context.revert();
  }} />,
  parameters: { docs: { source: { code: `import { useLayoutEffect, useRef } from "react";
import { Draggable } from "gsap/Draggable";
import { gsap } from "gsap";

gsap.registerPlugin(Draggable);

export function setup(stage: HTMLDivElement) {
  const a = stage.querySelector<HTMLElement>('[data-demo="a"]')!;
  const output = stage.querySelector<HTMLElement>('[data-demo="output"]')!;
  const context = gsap.context(() => {
    output.textContent = '按住方块水平拖动';
    const [item] = Draggable.create(a, { type: 'x', bounds: stage });
    return () => item.kill();
  }, stage);
  return () => context.revert();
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
  name: "SplitText.create()",
  render: () => <ApiDemo setup={(stage: HTMLDivElement) => {
    const output = stage.querySelector<HTMLElement>('[data-demo="output"]')!;
    const context = gsap.context(() => {
      output.textContent = '逐字入场示例';
      const split = SplitText.create(output, { type: 'chars' });
      gsap.from(split.chars, { y: 12, opacity: 0, stagger: 0.09, duration: 0.45 });
      return () => split.revert();
    }, stage);
    return () => context.revert();
  }} />,
  parameters: { docs: { source: { code: `import { useLayoutEffect, useRef } from "react";
import { SplitText } from "gsap/SplitText";
import { gsap } from "gsap";

gsap.registerPlugin(SplitText);

export function setup(stage: HTMLDivElement) {
  const output = stage.querySelector<HTMLElement>('[data-demo="output"]')!;
  const context = gsap.context(() => {
    output.textContent = '逐字入场示例';
    const split = SplitText.create(output, { type: 'chars' });
    gsap.from(split.chars, { y: 12, opacity: 0, stagger: 0.09, duration: 0.45 });
    return () => split.revert();
  }, stage);
  return () => context.revert();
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

export const RegisterEase: StoryObj = {
  name: "gsap.registerEase()",
  render: () => <ApiDemo setup={(stage: HTMLDivElement) => {
    const a = stage.querySelector<HTMLElement>('[data-demo="a"]')!;
    const context = gsap.context(() => {
      const name = 'xizhi.storybook.api-linear';
      gsap.registerEase(name, (progress) => progress);
      gsap.to(a, { x: 120, ease: name, duration: 1 });
    }, stage);
    return () => context.revert();
  }} />,
  parameters: { docs: { source: { code: `import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";

export function setup(stage: HTMLDivElement) {
  const a = stage.querySelector<HTMLElement>('[data-demo="a"]')!;
  const context = gsap.context(() => {
    const name = 'xizhi.storybook.api-linear';
    gsap.registerEase(name, (progress) => progress);
    gsap.to(a, { x: 120, ease: name, duration: 1 });
  }, stage);
  return () => context.revert();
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

export const ScrollTriggerCase: StoryObj = {
  name: "ScrollTrigger.create()",
  render: () => <ApiDemo setup={(stage: HTMLDivElement) => {
    const b = stage.querySelector<HTMLElement>('[data-demo="b"]')!;
    const output = stage.querySelector<HTMLElement>('[data-demo="output"]')!;
    const context = gsap.context(() => {
      stage.style.height = '110px';
      stage.style.overflow = 'auto';
      b.style.marginTop = '160px';
      output.textContent = '向下滚动，观察圆点位移';
      const tween = gsap.to(b, { x: 120, ease: 'none', paused: true });
      ScrollTrigger.create({ scroller: stage, trigger: b, start: 'top bottom', end: 'top top', scrub: true, animation: tween });
    }, stage);
    return () => context.revert();
  }} />,
  parameters: { docs: { source: { code: `import { useLayoutEffect, useRef } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { gsap } from "gsap";

gsap.registerPlugin(ScrollTrigger);

export function setup(stage: HTMLDivElement) {
  const b = stage.querySelector<HTMLElement>('[data-demo="b"]')!;
  const output = stage.querySelector<HTMLElement>('[data-demo="output"]')!;
  const context = gsap.context(() => {
    stage.style.height = '110px';
    stage.style.overflow = 'auto';
    b.style.marginTop = '160px';
    output.textContent = '向下滚动，观察圆点位移';
    const tween = gsap.to(b, { x: 120, ease: 'none', paused: true });
    ScrollTrigger.create({ scroller: stage, trigger: b, start: 'top bottom', end: 'top top', scrub: true, animation: tween });
  }, stage);
  return () => context.revert();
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

export const CustomEaseCurveCase = apiCase('CustomEase.create()', 'CustomEaseCurve', advanced.CustomEaseCurve, advancedSource);
export const FlipLayoutCase = apiCase('Flip.getState() / Flip.from()', 'FlipLayout', advanced.FlipLayout, advancedSource);
export const MorphSvgCase = apiCase('MorphSVGPlugin', 'MorphSvg', advanced.MorphSvg, advancedSource);
export const ObserveGestureCase = apiCase('Observer.create()', 'ObserveGesture', advanced.ObserveGesture, advancedSource);
export const ScrollToTargetCase = apiCase('ScrollToPlugin', 'ScrollToTarget', advanced.ScrollToTarget, advancedSource);
export const ReplaceTextCase = apiCase('TextPlugin', 'ReplaceText', advanced.ReplaceText, advancedSource);
export const ScrambleTextCase = apiCase('ScrambleTextPlugin', 'ScrambleText', advanced.ScrambleText, advancedSource);
export const RegisterEffectCase = apiCase('gsap.registerEffect()', 'RegisterEffect', advanced.RegisterEffect, advancedSource);
export const TimelineProgressCase = apiCase('timeline.progress()', 'TimelineProgress', advanced.TimelineProgress, advancedSource);
export const QuickSetterCase = apiCase('gsap.quickSetter()', 'QuickSetter', advanced.QuickSetter, advancedSource);
export const TweenControlsCase = apiCase('tween.play() / pause() / reverse()', 'TweenControls', advanced.TweenControls, advancedSource);
