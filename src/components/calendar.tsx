"use client"

import * as React from "react"
import { ChevronDown, ChevronLeft, ChevronRight } from "lucide-react"
import { DayPicker, type DayPickerProps } from "react-day-picker"
import { buttonVariants } from "./button.js"
import { cn } from "../lib/cn.js"

function Calendar({ className, classNames, showOutsideDays = true, components, ...props }: DayPickerProps) {
  return (
    <DayPicker
      showOutsideDays={showOutsideDays}
      data-slot="calendar"
      className={cn("relative w-fit p-3", className)}
      classNames={{
        months: "flex flex-col gap-4 sm:flex-row",
        month: "flex w-63 flex-col gap-2",
        month_caption: "relative flex h-8 w-full items-center justify-center px-9",
        caption_label: "text-sm font-medium",
        nav: "pointer-events-none absolute inset-x-3 top-3 z-10 flex items-center justify-between",
        button_previous: cn(buttonVariants({ variant: "ghost", size: "icon-sm" }), "pointer-events-auto size-8"),
        button_next: cn(buttonVariants({ variant: "ghost", size: "icon-sm" }), "pointer-events-auto size-8"),
        month_grid: "w-full table-fixed border-collapse",
        weekday: "h-8 p-0 text-center align-middle text-xs font-normal text-muted-foreground",
        day: "size-9 p-0 text-center align-middle text-sm",
        day_button: cn(
          buttonVariants({ variant: "ghost", size: "icon-sm" }),
          "size-9 rounded-md p-0 align-middle font-normal enabled:hover:bg-[color:var(--control-hover)]",
        ),
        selected: "[&>button]:bg-primary [&>button]:text-primary-foreground [&>button:enabled:hover]:bg-primary [&>button:enabled:hover]:text-primary-foreground",
        today: "[&:not([data-selected])>button]:bg-accent [&:not([data-selected])>button]:text-accent-foreground",
        outside: "text-muted-foreground opacity-50",
        disabled: "opacity-40",
        hidden: "invisible",
        ...classNames,
      }}
      components={{
        Chevron: ({ className: iconClassName, orientation, ...iconProps }) => {
          if (orientation === "left") return <ChevronLeft className={cn("size-4", iconClassName)} {...iconProps} />
          if (orientation === "right") return <ChevronRight className={cn("size-4", iconClassName)} {...iconProps} />
          return <ChevronDown className={cn("size-4", iconClassName)} {...iconProps} />
        },
        ...components,
      }}
      {...props}
    />
  )
}

export { Calendar }
