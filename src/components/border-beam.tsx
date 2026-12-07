import type { ComponentProps, CSSProperties } from 'react';
import { cn } from '../lib/cn.js';

export type BorderBeamProps = ComponentProps<'div'> & {
  color?: string;
  duration?: number;
  size?: number;
  borderWidth?: number;
  trigger?: 'always' | 'hover';
};

export function BorderBeam({
  color = 'var(--primary)', duration = 5, size = 16, borderWidth = 2,
  trigger = 'always', className, style, children, ...props
}: BorderBeamProps) {
  return (
    <div {...props} style={style} className={cn('yd-border-beam rounded-md', className)} data-slot="border-beam" data-trigger={trigger}>
      {children}
      <span aria-hidden="true" className="yd-border-beam-light" style={{
        '--yd-beam-color': color,
        '--yd-beam-duration': `${Math.max(0.1, duration)}s`,
        '--yd-beam-size': `${Math.min(100, Math.max(1, size))}%`,
        '--yd-beam-width': `${Math.max(0, borderWidth)}px`,
      } as CSSProperties} />
    </div>
  );
}
