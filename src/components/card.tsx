import type { ComponentProps } from 'react';
import { cn } from '../lib/cn.js';

export interface CardProps extends ComponentProps<'section'> {
  /** 卡片外观。 */
  variant?: 'outline' | 'surface' | 'highlight';
}

const cardVariants = {
  outline: 'border-border',
  surface: 'border-transparent',
  highlight: 'border-[color-mix(in_srgb,var(--primary)_15%,var(--border))] bg-[image:var(--card-highlight,linear-gradient(135deg,var(--card),var(--accent)))]',
};

export function Card({ title, variant = 'outline', className, children, ...props }: CardProps) {
  return (
    <section
      data-slot="card"
      className={cn('flex flex-col gap-3 rounded-lg border bg-card p-4 text-card-foreground', cardVariants[variant], className)}
      {...props}
    >
      {title && <CardTitle>{title}</CardTitle>}
      {children}
    </section>
  );
}

export function CardHeader({ className, ...props }: ComponentProps<'header'>) {
  return <header data-slot="card-header" className={cn('flex items-center gap-3', className)} {...props} />;
}

export function CardTitle({ className, ...props }: ComponentProps<'h3'>) {
  return <h3 data-slot="card-title" className={cn('text-sm font-semibold', className)} {...props} />;
}

export function CardDescription({ className, ...props }: ComponentProps<'p'>) {
  return <p data-slot="card-description" className={cn('text-sm text-muted-foreground', className)} {...props} />;
}

export function CardContent({ className, ...props }: ComponentProps<'div'>) {
  return <div data-slot="card-content" className={cn('min-w-0', className)} {...props} />;
}

export function CardFooter({ className, ...props }: ComponentProps<'footer'>) {
  return <footer data-slot="card-footer" className={cn('flex items-center gap-2 border-t border-border pt-2', className)} {...props} />;
}
