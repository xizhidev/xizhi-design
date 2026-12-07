'use client';

import { animate } from 'animejs';
import { useEffect, useRef, useState, type ComponentProps } from 'react';
import { useReducedMotion } from 'motion/react';

export type AnimeCounterProps = Omit<ComponentProps<'span'>, 'children'> & {
  value: number;
  from?: number;
  duration?: number;
  format?: (value: number) => string;
};

const round = (value: number) => String(Math.round(value));

export function AnimeCounter({ value, from = 0, duration = 700, format = round, ...props }: AnimeCounterProps) {
  const latest = useRef(from);
  const [display, setDisplay] = useState(from);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced || duration <= 0) {
      latest.current = value;
      setDisplay(value);
      return;
    }
    const target = { number: latest.current };
    const animation = animate(target, {
      number: value,
      duration,
      ease: 'outCubic',
      onUpdate: () => {
        latest.current = target.number;
        setDisplay(target.number);
      },
      onComplete: () => {
        latest.current = value;
        setDisplay(value);
      },
    });
    return () => { animation.cancel(); };
  }, [duration, reduced, value]);

  return (
    <span {...props} data-slot="anime-counter">
      <span aria-hidden="true">{format(display)}</span>
      <span className="sr-only">{format(value)}</span>
    </span>
  );
}
