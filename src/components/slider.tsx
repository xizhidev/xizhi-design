'use client'

import { Slider as SliderPrimitive } from '@base-ui/react/slider'
import { cn } from '../lib/cn.js'

type SliderProps = Omit<SliderPrimitive.Root.Props<number>, 'children'> & { ariaLabel: string }

export function Slider({ className, ariaLabel, ...props }: SliderProps) {
  return <SliderPrimitive.Root data-slot="slider" className={cn('relative flex w-full touch-none select-none items-center data-disabled:opacity-50', className)} {...props}>
    <SliderPrimitive.Control className="flex h-5 w-full items-center">
      <SliderPrimitive.Track className="relative h-1.5 w-full rounded-full bg-muted">
        <SliderPrimitive.Indicator className="absolute h-full rounded-full bg-primary" />
        <SliderPrimitive.Thumb getAriaLabel={() => ariaLabel} className="block size-4 rounded-full border border-primary bg-background shadow-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/50" />
      </SliderPrimitive.Track>
    </SliderPrimitive.Control>
  </SliderPrimitive.Root>
}
