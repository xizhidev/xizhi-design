import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "../lib/cn.js"

const alertVariants = cva(
  "relative grid w-full items-start gap-y-0.5 rounded-lg border px-4 py-3 text-sm has-[>svg]:grid-cols-[calc(var(--spacing)*4)_minmax(0,1fr)] has-[>svg]:gap-x-3 [&>svg]:size-4 [&>svg]:translate-y-0.5",
  {
    variants: {
      variant: {
        default: "bg-muted text-foreground",
        success:
          "border-status-success/30 bg-[color:var(--status-success-background,color-mix(in_srgb,var(--status-success)_10%,transparent))] text-[color:var(--alert-success-foreground,var(--foreground))] [&>svg]:text-status-success",
        warning:
          "border-status-warning/30 bg-[color:var(--status-warning-background,color-mix(in_srgb,var(--status-warning)_10%,transparent))] text-[color:var(--alert-warning-foreground,var(--foreground))] [&>svg]:text-status-warning",
        info:
          "border-[color:var(--status-info,#3b82f6)]/30 bg-[color:var(--status-info-background,color-mix(in_srgb,var(--status-info,#3b82f6)_10%,transparent))] text-[color:var(--alert-info-foreground,var(--foreground))] [&>svg]:text-[color:var(--status-info,#3b82f6)]",
        destructive:
          "border-destructive/30 bg-[color:var(--status-error-background,color-mix(in_srgb,var(--destructive)_10%,transparent))] text-destructive *:data-[slot=alert-description]:text-destructive/90",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
)

function Alert({
  className,
  variant = "default",
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof alertVariants>) {
  return (
    <div
      role="alert"
      data-slot="alert"
      className={cn(alertVariants({ variant }), className)}
      {...props}
    />
  )
}

function AlertTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-title"
      className={cn(
        "col-start-2 line-clamp-1 min-h-4 min-w-0 font-medium tracking-tight",
        className,
      )}
      {...props}
    />
  )
}

function AlertDescription({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="alert-description"
      className={cn(
        "col-start-2 grid min-w-0 justify-items-start gap-1 text-sm [overflow-wrap:anywhere] [&_p]:leading-relaxed",
        className,
      )}
      {...props}
    />
  )
}

export { Alert, AlertTitle, AlertDescription }
