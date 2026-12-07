"use client"

import { Clock3 } from "lucide-react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./select.js"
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
      <Select value={hour} items={HOUR_OPTIONS} disabled={disabled} onValueChange={(next) => {
        if (next !== null) onValueChange(`${next}:${minute}`)
      }}>
        <SelectTrigger aria-label="小时" className="h-8 min-w-15 border-0 bg-transparent px-2 font-normal shadow-none">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {HOUR_OPTIONS.map(({ value, label }) => <SelectItem key={value} value={value}>{label}</SelectItem>)}
        </SelectContent>
      </Select>
      <span className="text-sm text-muted-foreground">:</span>
      <Select value={minute} items={MINUTE_OPTIONS} disabled={disabled} onValueChange={(next) => {
        if (next !== null) onValueChange(`${hour}:${next}`)
      }}>
        <SelectTrigger aria-label="分钟" className="h-8 min-w-15 border-0 bg-transparent px-2 font-normal shadow-none">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {MINUTE_OPTIONS.map(({ value, label }) => <SelectItem key={value} value={value}>{label}</SelectItem>)}
        </SelectContent>
      </Select>
      <Clock3 className="mr-2 size-4 shrink-0 text-muted-foreground" />
    </div>
  )
}

export { TimePicker, normalizeTimeValue, type TimePickerProps }
