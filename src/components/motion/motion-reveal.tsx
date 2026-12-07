'use client';

import { motion, useReducedMotion, type HTMLMotionProps } from 'motion/react';

export type MotionRevealProps = Omit<HTMLMotionProps<'div'>, 'initial' | 'animate'> & {
  /** 入场方向，淡入时不产生位移。 */
  direction?: 'up' | 'down' | 'left' | 'right' | 'fade';
  /** 入场位移，单位为像素。 */
  distance?: number;
};

export function MotionReveal({ direction = 'up', distance = 16, transition, ...props }: MotionRevealProps) {
  const reduced = useReducedMotion();

  const x = direction === 'left' ? distance : direction === 'right' ? -distance : 0;
  const y = direction === 'up' ? distance : direction === 'down' ? -distance : 0;

  return (
    <motion.div
      {...props}
      data-slot="motion-reveal"
      initial={reduced ? false : { opacity: 0, x, y }}
      animate={{ opacity: 1, x: 0, y: 0 }}
      transition={reduced ? { duration: 0 } : transition ?? { type: 'spring', stiffness: 320, damping: 28 }}
    />
  );
}
