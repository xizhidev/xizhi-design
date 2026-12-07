'use client';

import { useLayoutEffect, useRef, useState, type ComponentPropsWithoutRef, type CSSProperties } from 'react';
import { cn } from '../lib/cn.js';

export type OverflowTitleProps = Omit<ComponentPropsWithoutRef<'span'>, 'children'> & {
  children: string;
  overflowStyle?: "ellipsis" | "fade";
};

export function OverflowTitle({ children, className, style, overflowStyle = "ellipsis", ...props }: OverflowTitleProps) {
  const viewport = useRef<HTMLSpanElement>(null);
  const text = useRef<HTMLSpanElement>(null);
  const [distance, setDistance] = useState(0);

  useLayoutEffect(() => {
    const clip = viewport.current;
    const label = text.current;
    if (!clip || !label) return;

    const measure = () => setDistance(Math.max(0, label.scrollWidth - clip.clientWidth));
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(clip);
    observer.observe(label);
    return () => observer.disconnect();
  }, [children]);

  return (
    <span
      {...props}
      ref={viewport}
      data-slot="overflow-title"
      data-overflow-style={overflowStyle}
      data-overflow={distance > 0 ? '' : undefined}
      className={cn('block min-w-0 max-w-full overflow-hidden whitespace-nowrap', className)}
      style={{
        '--overflow-title-distance': `${distance}px`,
        '--overflow-title-duration': `${Math.max(2, distance / 30 + 1)}s`,
        ...style,
      } as CSSProperties}
    >
      <span ref={text} className={cn("block", overflowStyle === "ellipsis" && "truncate")} data-slot="overflow-title-text">{children}</span>
    </span>
  );
}
