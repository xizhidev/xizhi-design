import type { ComponentProps } from 'react'
import { cn } from '../lib/cn.js'

type InputProps = ComponentProps<'input'> & { variant?: 'default' | 'gradient' };

export function Input({ className, type = 'text', variant = 'default', ...props }: InputProps) {
  return <input type={type} data-slot="input" data-variant={variant} className={cn('h-[var(--input-control-height,2.25rem)] w-full min-w-0 rounded-md border border-input bg-[color:var(--input-control-background,var(--background))] px-3 py-1 text-sm text-foreground outline-none placeholder:text-muted-foreground hover:[&:where([data-slot=input]:enabled:not(:focus,[aria-invalid=true]))]:border-border-interactive focus:[&:where([data-slot=input]:not([aria-invalid=true]))]:border-ring active:[&:where([data-slot=input]:enabled:not([aria-invalid=true]))]:border-ring disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive', className)} {...props} />
}
