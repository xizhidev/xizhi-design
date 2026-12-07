'use client';

import { gsap } from 'gsap';
import { useReducedMotion } from 'motion/react';
import { useLayoutEffect, useRef, type ComponentProps } from 'react';

export type GsapEaseMotionProps = ComponentProps<'div'> & {
  /** 缓动名称或将时间进度映射到动画进度的函数。 */
  ease?: string | ((progress: number) => number);
  /** 水平移动距离，单位为像素。 */
  distance?: number;
  /** 播放时长，单位为秒。 */
  duration?: number;
};

export function GsapEaseMotion({ ease = 'none', distance = 100, duration = 1, ...props }: GsapEaseMotionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useLayoutEffect(() => {
    const element = ref.current;
    if (!element) return;
    const context = gsap.context(() => {
      if (reduced || duration <= 0) gsap.set(element, { x: distance });
      else gsap.fromTo(element, { x: 0 }, { x: distance, duration, ease });
    }, element);
    return () => context.revert();
  }, [distance, duration, ease, reduced]);

  return <div {...props} ref={ref} data-slot="gsap-ease-motion" />;
}
