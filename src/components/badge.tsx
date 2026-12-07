import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '../lib/cn.js';

const badgeVariants = {
  plain: '',
  subtle: 'bg-secondary text-secondary-foreground',
  outline: 'border border-border text-foreground',
};

export function Badge({
  className, children, variant = 'plain', ...props
}: HTMLAttributes<HTMLSpanElement> & { children: ReactNode; variant?: keyof typeof badgeVariants }) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-md px-1.5 py-0.5 text-xs font-medium leading-none',
        badgeVariants[variant],
        className,
      )}
      {...props}
    >
      {children}
    </span>
  );
}
