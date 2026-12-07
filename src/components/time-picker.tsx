"use client"

import { Clock3 } from "lucide-react"
import { SettingsSelect } from "./select.js"
import { cn } from "../lib/cn.js"

type TimePickerProps = {
  value: string
  onValueChange: (value: string) => void
  disabled?: boolean
  ariaLabel?: string
  className?: string
}

const HOUR_OPTIONS = Array.from({ length: 24 }, (_, hour) => {
  const value = String(hour).padStart(2, "0")
  return { value, label: value }
})

const MINUTE_OPTIONS = Array.from({ length: 60 }, (_, minute) => {
  const value = String(minute).padStart(2, "0")
  return { value, label: value }
})

function normalizeTimeValue(value: string): [string, string] {
  const match = /^(\d{2}):(\d{2})$/.exec(value)
  if (!match) return ["09", "00"]
  const hour = Number(match[1])
  const minute = Number(match[2])
  if (hour > 23 || minute > 59) return ["09", "00"]
  return [match[1], match[2]]
}

function TimePicker({ value, onValueChange, disabled, ariaLabel, className }: TimePickerProps) {
  const [hour, minute] = normalizeTimeValue(value)
  return (
    <div
      role="group"
      aria-label={ariaLabel}
      className={cn("flex h-9 items-center rounded-md border border-input bg-background", className)}
    >
      <SettingsSelect
        value={hour}
        options={HOUR_OPTIONS}
        onValueChange={(nextHour) => onValueChange(`${nextHour}:${minute}`)}
        disabled={disabled}
        ariaLabel={ariaLabel ? `${ariaLabel} hour` : undefined}
        className="h-8 min-w-15 border-0 bg-transparent px-2 font-normal shadow-none"
      />
      <span className="text-sm text-muted-foreground">:</span>
      <SettingsSelect
        value={minute}
        options={MINUTE_OPTIONS}
        onValueChange={(nextMinute) => onValueChange(`${hour}:${nextMinute}`)}
        disabled={disabled}
        ariaLabel={ariaLabel ? `${ariaLabel} minute` : undefined}
        className="h-8 min-w-15 border-0 bg-transparent px-2 font-normal shadow-none"
      />
      <Clock3 className="mr-2 size-4 shrink-0 text-muted-foreground" />
    </div>
  )
}

export { TimePicker, normalizeTimeValue, type TimePickerProps }
