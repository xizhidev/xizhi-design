import { Button as ButtonPrimitive } from '@base-ui/react/button'
import { cva, type VariantProps } from 'class-variance-authority'

import { cn } from '../lib/cn.js'

const buttonVariants = cva(
  "group/button inline-flex shrink-0 cursor-pointer items-center justify-center rounded-md border border-transparent bg-clip-padding text-[length:var(--type-control)] font-normal whitespace-nowrap transition-all outline-none select-none focus-visible:shadow-[var(--shadow-focus)] active:opacity-80 disabled:cursor-not-allowed disabled:pointer-events-none disabled:opacity-50 dark:disabled:bg-[color:var(--button-disabled-background)] dark:disabled:text-[color:var(--button-disabled-foreground)] dark:disabled:opacity-100 dark:disabled:shadow-none aria-invalid:border-destructive [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default:
          'bg-[color:var(--button-primary-background,var(--primary))] text-primary-foreground shadow-[var(--shadow-button-inset)] hover:bg-[color:var(--button-primary-hover,color-mix(in_srgb,var(--button-primary-background,var(--primary)),black_12%))]',
        neutral: 'bg-[color:var(--neutral-action)] text-white hover:bg-[color:color-mix(in_srgb,var(--neutral-action),black_12%)]',
        gradient: 'gradient-action rounded-lg bg-primary font-medium text-primary-foreground hover:brightness-90',
        outline:
          'border-border-interactive bg-transparent text-foreground hover:bg-muted aria-expanded:bg-muted aria-expanded:text-foreground',
        secondary:
          'bg-secondary text-secondary-foreground hover:bg-muted aria-expanded:bg-secondary aria-expanded:text-secondary-foreground',
        ghost:
          'hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground',
        destructive:
          'bg-destructive/10 text-destructive hover:bg-destructive/20 focus-visible:shadow-[var(--shadow-focus)]',
        destructiveSolid:
          'bg-destructive text-destructive-foreground shadow-[var(--shadow-button-inset)] hover:bg-destructive/90 dark:bg-[color:var(--button-danger-background)] dark:text-foreground dark:hover:bg-[color:var(--button-danger-hover)]',
        link: 'text-foreground underline-offset-4 hover:underline',
        cream:
          'bg-background text-foreground hover:bg-muted',
        pill:
          'rounded-full bg-background text-foreground opacity-50 shadow-[var(--shadow-button-inset)] hover:opacity-80 active:opacity-80 dark:bg-secondary dark:opacity-100 dark:hover:bg-[color:var(--control-hover)] dark:hover:opacity-100',
      },
      size: {
        default:
          'h-[var(--button-height-default,calc(var(--spacing)*8))] gap-1.5 px-4 has-data-[icon=inline-end]:pr-3 has-data-[icon=inline-start]:pl-3',
        xs: "h-6 gap-1 rounded-md px-2 text-xs in-data-[slot=button-group]:rounded-md has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3",
        sm: "h-[var(--button-height-sm,calc(var(--spacing)*7))] gap-1 rounded-md px-3 text-[0.8rem] in-data-[slot=button-group]:rounded-md has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2 [&_svg:not([class*='size-'])]:size-3.5",
        lg: 'h-[var(--button-height-lg,calc(var(--spacing)*9))] gap-1.5 px-4 has-data-[icon=inline-end]:pr-3 has-data-[icon=inline-start]:pl-3',
        icon: 'size-8',
        'icon-xs':
          "size-6 rounded-md in-data-[slot=button-group]:rounded-md [&_svg:not([class*='size-'])]:size-3",
        'icon-sm': 'size-7 rounded-md in-data-[slot=button-group]:rounded-md',
        'icon-lg': 'size-9',
        pill: 'h-8 rounded-full px-4',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
)

function Button({
  className,
  variant = 'default',
  size = 'default',
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      data-variant={variant}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
