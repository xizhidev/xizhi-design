"use client"

import { NativeSelect, NativeSelectOption, NativeSelectOptGroup } from "./native-select.js"
import {
  Combobox, ComboboxInput, ComboboxContent, ComboboxEmpty, ComboboxList, ComboboxItem,
  ComboboxTrigger, ComboboxValue, ComboboxGroup, ComboboxLabel, ComboboxCollection,
  ComboboxSeparator, ComboboxChips, ComboboxChip, ComboboxChipsInput,
} from "./combobox.js"
import { Menu as MenuPrimitive } from "@base-ui/react/menu"
import { Select as SelectPrimitive } from "@base-ui/react/select"
import { Check, ChevronDown, X } from "lucide-react"
import { CheckIcon, ChevronDownIcon, ChevronUpIcon } from "lucide-react"
import { cn } from "../lib/cn.js"

export type SelectOption<T extends string = string> = {
  value: T
  label: string
}

const selectTriggerClassName =
  "flex h-9 min-w-0 cursor-pointer items-center justify-between gap-2 overflow-hidden whitespace-nowrap rounded-md border border-input bg-background px-3 text-sm font-medium text-foreground transition-colors hover:bg-accent disabled:cursor-not-allowed disabled:opacity-50"

const selectPopupClassName =
  "max-h-60 min-w-(--anchor-width) overflow-y-auto rounded-md border border-border bg-popover/90 p-1 text-popover-foreground shadow-md backdrop-blur-md supports-[backdrop-filter]:bg-popover/80"

const selectItemClassName =
  "relative flex w-full cursor-default items-center rounded-sm py-1.5 pr-8 pl-2 text-sm outline-none select-none data-highlighted:bg-accent data-highlighted:text-accent-foreground"

type SettingsSelectProps<T extends string> = {
  value: T
  options: SelectOption<T>[]
  onValueChange: (value: T) => void
  className?: string
  positionerClassName?: string
  disabled?: boolean
  ariaLabel?: string
  placeholder?: string
  onClear?: () => void
  clearLabel?: string
}

/** @deprecated 改用 Select、SelectTrigger 和 SelectItem。将在下一个版本移除。 */
export function SettingsSelect<T extends string>({
  value,
  options,
  onValueChange,
  className,
  positionerClassName,
  disabled,
  ariaLabel,
  placeholder = "",
  onClear,
  clearLabel = "Clear selection",
}: SettingsSelectProps<T>) {
  const select = (
    <SelectPrimitive.Root
      value={value}
      onValueChange={(next) => {
        if (next != null) onValueChange(next as T)
      }}
      disabled={disabled}
    >
      <SelectPrimitive.Trigger
        data-slot="settings-select-trigger"
        aria-label={ariaLabel}
        className={cn(selectTriggerClassName, onClear && "pr-12", className)}
      >
        <SelectPrimitive.Value data-slot="settings-select-value" className="min-w-0 flex-1 truncate text-left">
          {(current) =>
            options.find((opt) => opt.value === current)?.label || placeholder
          }
        </SelectPrimitive.Value>
        <SelectPrimitive.Icon data-slot="settings-select-icon" className="shrink-0 text-muted-foreground">
          <ChevronDown className="size-4" />
        </SelectPrimitive.Icon>
      </SelectPrimitive.Trigger>

      <SelectPrimitive.Portal>
        <SelectPrimitive.Positioner
          data-slot="settings-select-positioner"
          className={cn("z-50", positionerClassName)}
          sideOffset={4}
          alignItemWithTrigger={false}
        >
          <SelectPrimitive.Popup data-slot="settings-select-popup" className={selectPopupClassName}>
            <SelectPrimitive.List data-slot="settings-select-list">
              {options.map((option) => (
                <SelectPrimitive.Item
                  data-slot="settings-select-item"
                  key={option.value}
                  value={option.value}
                  className={selectItemClassName}
                >
                  <SelectPrimitive.ItemText>
                    {option.label}
                  </SelectPrimitive.ItemText>
                  <SelectPrimitive.ItemIndicator className="absolute right-2 flex size-3.5 items-center justify-center">
                    <Check className="size-4" />
                  </SelectPrimitive.ItemIndicator>
                </SelectPrimitive.Item>
              ))}
            </SelectPrimitive.List>
          </SelectPrimitive.Popup>
        </SelectPrimitive.Positioner>
      </SelectPrimitive.Portal>
    </SelectPrimitive.Root>
  )

  if (!onClear) return select

  return (
    <div className="relative">
      {select}
      <button
        type="button"
        aria-label={clearLabel}
        disabled={disabled}
        onClick={onClear}
        className="absolute top-1/2 right-2 flex size-6 -translate-y-1/2 items-center justify-center rounded-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground disabled:pointer-events-none disabled:opacity-50"
      >
        <X className="size-3.5" />
      </button>
    </div>
  )
}

type SettingsMultiSelectProps<T extends string> = {
  values: T[]
  options: SelectOption<T>[]
  onValuesChange: (values: T[]) => void
  className?: string
  disabled?: boolean
  placeholder?: string
  allSelectedLabel?: string
}

function formatMultiSelectLabel<T extends string>(
  values: T[],
  options: SelectOption<T>[],
  placeholder: string,
  allSelectedLabel: string,
): string {
  if (values.length === 0) return placeholder
  if (values.length === options.length && options.length > 0) return allSelectedLabel
  const labels = options.filter((option) => values.includes(option.value)).map((option) => option.label)
  if (labels.length <= 2) return labels.join("、")
  return `已选 ${labels.length} 项`
}

export function SettingsMultiSelect<T extends string>({
  values,
  options,
  onValuesChange,
  className,
  disabled,
  placeholder = "请选择",
  allSelectedLabel = "全部",
}: SettingsMultiSelectProps<T>) {
  const selected = new Set(values)
  const triggerLabel = formatMultiSelectLabel(values, options, placeholder, allSelectedLabel)

  return (
    <MenuPrimitive.Root modal={false}>
      <MenuPrimitive.Trigger
        disabled={disabled}
        className={cn(selectTriggerClassName, className)}
      >
        <span className="min-w-0 flex-1 truncate text-left font-normal">{triggerLabel}</span>
        <ChevronDown className="size-4 shrink-0 text-muted-foreground" />
      </MenuPrimitive.Trigger>

      <MenuPrimitive.Portal>
        <MenuPrimitive.Positioner className="z-50" sideOffset={4} align="start">
          <MenuPrimitive.Popup className={selectPopupClassName}>
            {options.map((option) => {
              const checked = selected.has(option.value)
              return (
                <MenuPrimitive.CheckboxItem
                  key={option.value}
                  checked={checked}
                  closeOnClick={false}
                  onCheckedChange={(nextChecked) => {
                    const next = new Set(values)
                    if (nextChecked) {
                      next.add(option.value)
                    } else {
                      next.delete(option.value)
                    }
                    onValuesChange([...next])
                  }}
                  className={selectItemClassName}
                >
                  {option.label}
                  <MenuPrimitive.CheckboxItemIndicator className="absolute right-2 flex size-3.5 items-center justify-center">
                    <Check className="size-4" />
                  </MenuPrimitive.CheckboxItemIndicator>
                </MenuPrimitive.CheckboxItem>
              )
            })}
          </MenuPrimitive.Popup>
        </MenuPrimitive.Positioner>
      </MenuPrimitive.Portal>
    </MenuPrimitive.Root>
  )
}

function SelectRoot<Value, Multiple extends boolean | undefined = false>(
  props: SelectPrimitive.Root.Props<Value, Multiple>
) {
  return <SelectPrimitive.Root {...props} />
}

function SelectGroup({ className, ...props }: SelectPrimitive.Group.Props) {
  return (
    <SelectPrimitive.Group
      data-slot="select-group"
      className={cn("scroll-my-1 p-1", className)}
      {...props}
    />
  )
}

function SelectValue({ className, ...props }: SelectPrimitive.Value.Props) {
  return (
    <SelectPrimitive.Value
      data-slot="select-value"
      className={cn("flex flex-1 text-left", className)}
      {...props}
    />
  )
}

function SelectTrigger({
  className,
  size = "default",
  variant = "outline",
  children,
  ...props
}: SelectPrimitive.Trigger.Props & {
  size?: "sm" | "default"
  /** 选择框触发按钮的边框样式。 */
  variant?: "outline" | "borderless"
}) {
  return (
    <SelectPrimitive.Trigger
      data-slot="select-trigger"
      data-size={size}
      className={cn(
        selectTriggerClassName,
        "w-fit gap-2 focus-visible:ring-2 focus-visible:ring-ring aria-invalid:border-destructive data-placeholder:text-muted-foreground",
        size === "sm" && "h-7 px-2",
        variant === "borderless" && "border-transparent hover:bg-muted dark:bg-transparent",
        className
      )}
      {...props}
    >
      {children}
      <SelectPrimitive.Icon
        render={
          <ChevronDownIcon
            className="pointer-events-none size-4 text-muted-foreground"
          />
        }
      />
    </SelectPrimitive.Trigger>
  )
}

function SelectContent({
  className,
  portalContainer,
  children,
  side = "bottom",
  sideOffset = 4,
  align = "center",
  alignOffset = 0,
  alignItemWithTrigger = false,
  ...props
}: SelectPrimitive.Popup.Props & { portalContainer?: SelectPrimitive.Portal.Props["container"] } &
  Pick<
    SelectPrimitive.Positioner.Props,
    "align" | "alignOffset" | "side" | "sideOffset" | "alignItemWithTrigger"
  >) {
  return (
    <SelectPrimitive.Portal container={portalContainer}>
      <SelectPrimitive.Positioner
        side={side}
        sideOffset={sideOffset}
        align={align}
        alignOffset={alignOffset}
        alignItemWithTrigger={alignItemWithTrigger}
        className="isolate z-50"
      >
        <SelectPrimitive.Popup
          data-slot="select-content"
          data-align-trigger={alignItemWithTrigger}
          className={cn(
            selectPopupClassName,
            "relative isolate z-50 max-h-[min(15rem,var(--available-height))] w-max origin-(--transform-origin) overflow-x-hidden text-sm",
            className
          )}
          {...props}
        >
          <SelectScrollUpButton />
          <SelectPrimitive.List>{children}</SelectPrimitive.List>
          <SelectScrollDownButton />
        </SelectPrimitive.Popup>
      </SelectPrimitive.Positioner>
    </SelectPrimitive.Portal>
  )
}

function SelectLabel({
  className,
  ...props
}: SelectPrimitive.GroupLabel.Props) {
  return (
    <SelectPrimitive.GroupLabel
      data-slot="select-label"
      className={cn("px-1.5 py-1 text-xs text-muted-foreground", className)}
      {...props}
    />
  )
}

function SelectItem({
  className,
  children,
  ...props
}: SelectPrimitive.Item.Props) {
  return (
    <SelectPrimitive.Item
      data-slot="select-item"
      className={cn(
        selectItemClassName,
        "items-center gap-1.5 data-disabled:pointer-events-none data-disabled:opacity-50",
        className
      )}
      {...props}
    >
      <SelectPrimitive.ItemText className="flex flex-1 shrink-0 gap-2 whitespace-nowrap">
        {children}
      </SelectPrimitive.ItemText>
      <SelectPrimitive.ItemIndicator
        render={
          <span className="pointer-events-none absolute right-2 flex size-4 items-center justify-center" />
        }
      >
        <CheckIcon
          className="pointer-events-none"
        />
      </SelectPrimitive.ItemIndicator>
    </SelectPrimitive.Item>
  )
}

function SelectSeparator({
  className,
  ...props
}: SelectPrimitive.Separator.Props) {
  return (
    <SelectPrimitive.Separator
      data-slot="select-separator"
      className={cn("pointer-events-none -mx-1 my-1 h-px bg-border", className)}
      {...props}
    />
  )
}

function SelectScrollUpButton({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.ScrollUpArrow>) {
  return (
    <SelectPrimitive.ScrollUpArrow
      data-slot="select-scroll-up-button"
      className={cn(
        "top-0 z-10 flex w-full cursor-default items-center justify-center bg-popover py-1 [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    >
      <ChevronUpIcon
      />
    </SelectPrimitive.ScrollUpArrow>
  )
}

function SelectScrollDownButton({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.ScrollDownArrow>) {
  return (
    <SelectPrimitive.ScrollDownArrow
      data-slot="select-scroll-down-button"
      className={cn(
        "bottom-0 z-10 flex w-full cursor-default items-center justify-center bg-popover py-1 [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    >
      <ChevronDownIcon
      />
    </SelectPrimitive.ScrollDownArrow>
  )
}

const Select = Object.assign(SelectRoot, {
  Native: NativeSelect,
  Option: NativeSelectOption,
  OptGroup: NativeSelectOptGroup,
  Search: Combobox,
  SearchInput: ComboboxInput,
  SearchContent: ComboboxContent,
  SearchEmpty: ComboboxEmpty,
  SearchList: ComboboxList,
  SearchItem: ComboboxItem,
  SearchTrigger: ComboboxTrigger,
  SearchValue: ComboboxValue,
  SearchGroup: ComboboxGroup,
  SearchLabel: ComboboxLabel,
  SearchCollection: ComboboxCollection,
  SearchSeparator: ComboboxSeparator,
  SearchChips: ComboboxChips,
  SearchChip: ComboboxChip,
  SearchChipsInput: ComboboxChipsInput,
})

export {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectScrollDownButton,
  SelectScrollUpButton,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
}
