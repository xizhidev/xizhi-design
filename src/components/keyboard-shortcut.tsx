"use client"

import { Command } from "lucide-react"
import { cn } from "../lib/cn.js"

const isMac =
  typeof navigator !== "undefined" &&
  /Mac|iPhone|iPod|iPad/i.test(navigator.platform)

const KEY_LABELS: Record<string, string> = {
  enter: "↵",
  tab: "Tab",
  comma: ",",
  backslash: "\\",
  space: "Space",
}

const SIZE_STYLES = {
  sm: {
    cap: "inline-flex size-5 shrink-0 items-center justify-center rounded-[4px] leading-none",
    wideCap:
      "inline-flex h-5 min-w-5 shrink-0 items-center justify-center rounded-[4px] px-1 leading-none",
    glyph: "flex size-3 items-center justify-center",
    text: "text-[12px] font-medium leading-none",
    ctrlText: "text-[10px] font-medium leading-none",
  },
  md: {
    cap: "inline-flex size-7 shrink-0 items-center justify-center rounded-md leading-none",
    wideCap:
      "inline-flex h-7 min-w-7 shrink-0 items-center justify-center rounded-md px-1.5 leading-none",
    glyph: "flex size-4 items-center justify-center",
    text: "text-sm font-medium leading-none",
    ctrlText: "text-[11px] font-medium leading-none",
  },
  lg: {
    cap: "inline-flex size-10 shrink-0 items-center justify-center rounded-lg border border-border bg-muted leading-none",
    wideCap:
      "inline-flex h-10 min-w-10 shrink-0 items-center justify-center rounded-lg border border-border bg-muted px-2 leading-none",
    glyph: "flex size-5 items-center justify-center",
    text: "text-base font-medium leading-none",
    ctrlText: "text-xs font-medium leading-none",
  },
} as const

function needsWideCap(label: string) {
  return label.length > 1
}

type KeyboardShortcutProps = {
  keys: string[]
  variant?: "default" | "on-primary"
  size?: keyof typeof SIZE_STYLES
  className?: string
}

function keyCapVariant(variant: KeyboardShortcutProps["variant"]) {
  return variant === "on-primary"
    ? "bg-primary-foreground/15 text-primary-foreground"
    : "bg-muted text-muted-foreground"
}

function ModKey({
  variant,
  size,
}: {
  variant: KeyboardShortcutProps["variant"]
  size: keyof typeof SIZE_STYLES
}) {
  const styles = SIZE_STYLES[size]
  if (isMac) {
    return (
      <kbd className={cn(styles.cap, keyCapVariant(variant))}>
        <span className={styles.glyph}>
          <Command className="size-full" strokeWidth={2.5} aria-hidden />
        </span>
      </kbd>
    )
  }

  return (
    <kbd className={cn(styles.wideCap, keyCapVariant(variant))}>
      <span className={cn(styles.text, styles.ctrlText)}>Ctrl</span>
    </kbd>
  )
}

function LetterKey({
  label,
  variant,
  size,
}: {
  label: string
  variant: KeyboardShortcutProps["variant"]
  size: keyof typeof SIZE_STYLES
}) {
  const styles = SIZE_STYLES[size]
  const wide = needsWideCap(label)
  return (
    <kbd className={cn(wide ? styles.wideCap : styles.cap, keyCapVariant(variant))}>
      <span className={cn(wide ? styles.text : styles.glyph, !wide && styles.text)}>
        {label}
      </span>
    </kbd>
  )
}

function renderKey(
  key: string,
  variant: KeyboardShortcutProps["variant"],
  size: keyof typeof SIZE_STYLES,
  index: number,
) {
  const normalized = key.toLowerCase()

  if (normalized === "mod") {
    return <ModKey key={`${key}-${index}`} variant={variant} size={size} />
  }

  const label =
    normalized === "control"
      ? isMac
        ? "⌃"
        : "Ctrl"
      : normalized === "shift"
        ? isMac
          ? "⇧"
          : "Shift"
        : normalized === "alt"
          ? isMac
            ? "⌥"
            : "Alt"
          : (KEY_LABELS[normalized] ?? key.toUpperCase())

  return (
    <LetterKey
      key={`${key}-${index}`}
      label={label}
      variant={variant}
      size={size}
    />
  )
}

/** @deprecated 改用 Kbd 或 KbdGroup；跨平台按键标签由调用方处理。将在下一个版本移除。 */
export function KeyboardShortcut({
  keys,
  variant = "default",
  size = "sm",
  className,
}: KeyboardShortcutProps) {
  return (
    <span
      className={cn("inline-flex items-center gap-1 leading-none", className)}
      aria-hidden
    >
      {keys.map((key, index) => renderKey(key, variant, size, index))}
    </span>
  )
}
