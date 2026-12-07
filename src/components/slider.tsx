'use client'

import { Slider as SliderPrimitive } from '@base-ui/react/slider'
import { CaptchaSlider } from './captcha.js'
import { cn } from '../lib/cn.js'

type SliderValue = number | readonly number[]
type SliderProps<Value extends SliderValue = number> = Omit<SliderPrimitive.Root.Props<Value>, 'children'> & {
  ariaLabel: string | ((index: number) => string)
  variant?: "default" | "stepped"
  getAriaValueText?: SliderPrimitive.Thumb.Props["getAriaValueText"]
}

function SliderRoot<Value extends SliderValue = number>({ className, ariaLabel, getAriaValueText, variant = "default", ...props }: SliderProps<Value>) {
  const { value, defaultValue } = props
  const initial = value ?? defaultValue
  const stepped = variant === 'stepped'
  const { min = 0, max = 100, step = 1 } = props
  const intervals = step > 0 ? Math.floor((max - min) / step + 1e-8) : 0
  const count = Array.isArray(initial) ? initial.length : 1

  return (
    <SliderPrimitive.Root data-slot="slider" className={cn('relative flex w-full touch-none select-none items-center data-disabled:opacity-50', className)} {...props}>
      <SliderPrimitive.Control className="flex h-6 w-full cursor-pointer items-center px-2">
        <SliderPrimitive.Track className={cn("relative h-2 w-full rounded-full bg-muted", stepped && "h-5 bg-accent")}>
          <SliderPrimitive.Indicator className={cn("absolute h-full rounded-full bg-primary", stepped && "bg-[color:var(--send-background)]")} />
          {stepped && intervals > 0 && intervals <= 20 && (
            <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 inset-x-2.5">
              {Array.from({ length: intervals + 1 }, (_, index) => (
                <span key={index} className="absolute top-1/2 size-1 -translate-x-1/2 -translate-y-1/2 rounded-full bg-current opacity-40"
                  style={{ left: `${index * step / (max - min) * 100}%` }} />
              ))}
            </div>
          )}
          {Array.from({ length: count }, (_, index) => (
            <SliderPrimitive.Thumb key={index} index={index} getAriaValueText={getAriaValueText}
              getAriaLabel={() => typeof ariaLabel === 'function' ? ariaLabel(index) : count > 1 ? `${ariaLabel} ${index + 1}` : ariaLabel}
              className={cn("block size-4 cursor-grab rounded-full border-2 border-primary bg-background shadow-sm outline-none hover:ring-4 hover:ring-ring/30 active:cursor-grabbing focus-visible:ring-4 focus-visible:ring-ring/50",
                stepped && "z-10 size-6 border border-black/15 bg-white")} />
          ))}
        </SliderPrimitive.Track>
      </SliderPrimitive.Control>
    </SliderPrimitive.Root>
  )
}

export const Slider = Object.assign(SliderRoot, { Captcha: CaptchaSlider })
