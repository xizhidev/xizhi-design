import { X } from 'lucide-react';
import type { ComponentProps } from 'react';
import { cn } from '../lib/cn.js';

const variants = {
  subtle: 'border-transparent bg-secondary text-secondary-foreground',
  outline: 'border-border text-foreground',
  info: 'border-transparent bg-[color:var(--status-info-background,#eff6ff)] text-[color:var(--tag-info-foreground,#235b9a)]',
  success: 'border-transparent bg-[color:var(--status-success-background,#e8f7ef)] text-[color:var(--tag-success-foreground,#186446)]',
  warning: 'border-transparent bg-[color:var(--status-warning-background,#fff3d8)] text-[color:var(--tag-warning-foreground,#78520a)]',
  error: 'border-transparent bg-[color:var(--status-error-background,#fdecef)] text-[color:var(--tag-error-foreground,#9c1e38)]',
  solid: 'border-transparent bg-primary text-primary-foreground',
};

export type TagProps = ComponentProps<'span'> & {
  variant?: keyof typeof variants;
  onRemove?: () => void;
  removeLabel?: string;
};

export function Tag({ variant = 'subtle', className, children, onRemove, removeLabel = '移除标签', ...props }: TagProps) {
  return (
    <span
      {...props}
      data-slot="tag"
      className={cn('inline-flex max-w-full items-center gap-1 rounded-md border px-2 py-0.5 text-xs font-medium', variants[variant], className)}
    >
      {children}
      {onRemove && (
        <button type="button" aria-label={removeLabel} onClick={onRemove}
          className="inline-flex size-5 shrink-0 items-center justify-center rounded-sm hover:bg-foreground/10 focus-visible:outline-2 focus-visible:outline-ring">
          <X size={12} aria-hidden="true" />
        </button>
      )}
    </span>
  );
}
