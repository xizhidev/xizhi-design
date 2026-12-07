'use client';

import { gsap } from 'gsap';
import { useEffect, useRef, type ComponentProps } from 'react';
import { useReducedMotion } from 'motion/react';

export type GsapStaggerProps = ComponentProps<'div'> & {
  /** 入场位移的轴向。 */
  axis?: 'x' | 'y';
  /** 从首项、居中项或末项开始播放。 */
  from?: 'start' | 'center' | 'end';
  distance?: number;
  duration?: number;
  stagger?: number;
};

export function GsapStagger({
  axis = 'y', from = 'start', distance = 12, duration = 0.35, stagger = 0.07, children, ...props
}: GsapStaggerProps) {
  const element = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const target = element.current;
    if (!target?.children.length || reduced) return;
    const context = gsap.context(() => {
      gsap.from(target.children, { [axis]: distance, opacity: 0, duration, stagger: { each: stagger, from }, ease: 'power2.out' });
    }, target);
    return () => context.revert();
  }, [axis, distance, duration, from, reduced, stagger]);

  return <div {...props} data-slot="gsap-stagger" ref={element}>{children}</div>;
}
