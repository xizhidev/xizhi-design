import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '../lib/cn.js';

const badgeVariants = {
  plain: '',
  dot: 'size-2 rounded-full bg-blue-600 p-0 dark:bg-blue-500',
  count: 'h-5 min-w-5 justify-center rounded-full bg-blue-700 px-1.5 py-0 text-white tabular-nums',
  subtle: 'bg-secondary text-secondary-foreground',
  outline: 'border border-border text-foreground',
};

export function Badge({
  className, children, variant = 'plain', ...props
}: HTMLAttributes<HTMLSpanElement> & { children?: ReactNode; variant?: keyof typeof badgeVariants }) {
  return (
    <span
      data-slot="badge"
      data-variant={variant}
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
