"use client";

import { useCallback, useId, useRef, useState, type ComponentProps } from "react";
import { CheckIcon, Loader2Icon } from "lucide-react";
import { cn } from "../../lib/cn.js";
import { inkButton, mono, paper } from "../surfaces.js";
import { clamp } from "../range.js";
import { useReceiptFocus } from "./receipt-focus.js";

export interface OptionListOption {
  id: string;
  label: string;
  description?: string | undefined;
  disabled?: boolean | undefined;
}

export interface OptionListCustomOption {
  label?: string;
  placeholder?: string;
}

export interface OptionListProps extends Omit<
  ComponentProps<"div">,
  "children" | "defaultValue" | "onChange"
> {
  options: readonly OptionListOption[];
  /** One option answers the question, or several do. */
  selectionMode?: "single" | "multiple" | undefined;
  /**
   * Options the list starts selected: checked in a multiple selection, and
   * marked as the current answer in a single one.
   */
  defaultValue?: readonly string[] | undefined;
  /** The fewest options a multiple selection confirms with. */
  minSelections?: number | undefined;
  /** The most options a multiple selection may hold. */
  maxSelections?: number | undefined;
  /**
   * Commits the answer: a single selection commits on pick, a multiple one on
   * the confirm button. Without it the list only displays its options. A
   * rejected promise reopens the list, because the answer never landed.
   */
  onConfirm?: ((ids: string[], customText?: string) => void | Promise<void>) | undefined;
  /** Enables a free text answer, counted as one selection. */
  customOption?: OptionListCustomOption | undefined;
  defaultCustomText?: string | undefined;
  choiceCustomText?: string | undefined;
  confirmLabel?: string | undefined;
  /**
   * The committed answer. Once set, the list is a receipt of just these
   * options and takes no further input.
   */
  choice?: readonly string[] | undefined;
}

const row =
  "flex w-full items-start gap-2.5 rounded-xl px-2 py-2 text-start transition-colors outline-none focus-visible:ring-1 focus-visible:ring-foreground/20";

function OptionText({ option }: { option: OptionListOption }) {
  return (
    <span className="flex min-w-0 flex-1 flex-col gap-0.5">
      <span className="text-[13.5px] leading-5 break-words">
        {option.label}
      </span>
      {option.description ? (
        <span className="text-muted-foreground text-xs leading-4 break-words">
          {option.description}
        </span>
      ) : null}
    </span>
  );
}

export function OptionList({
  options,
  selectionMode = "single",
  defaultValue,
  minSelections = 1,
  maxSelections,
  onConfirm,
  customOption,
  defaultCustomText,
  choiceCustomText,
  confirmLabel = "确认",
  choice,
  className,
  ...props
}: OptionListProps) {
  const multiple = selectionMode === "multiple";
  const [selected, setSelected] = useState<readonly string[]>(() =>
    (defaultValue ?? []).filter((id) => options.some((o) => o.id === id)),
  );
  const [pending, setPending] = useState<readonly string[] | null>(null);
  const [confirmed, setConfirmed] = useState<{ ids: string[]; text?: string }>();
  const [customOpen, setCustomOpen] = useState(Boolean(defaultCustomText));
  const [draft, setDraft] = useState(defaultCustomText ?? "");
  const inputId = useId();
  const submitting = useRef(false);
  const [error, setError] = useState<string | null>(null);
  const { receiptRef, focusHandlers } = useReceiptFocus<HTMLDivElement>(props);
  const forwardedRef = props.ref;
  const setReceiptRef = useCallback(
    (node: HTMLDivElement | null) => {
      receiptRef.current = node;
      if (typeof forwardedRef === "function") return forwardedRef(node);
      if (forwardedRef && typeof forwardedRef === "object")
        (forwardedRef as { current: HTMLDivElement | null }).current = node;
      return undefined;
    },
    [forwardedRef, receiptRef],
  );

  const root = cn(
    paper,
    "flex w-full max-w-sm flex-col gap-1 rounded-2xl p-2",
    className,
  );

  const controlledReceipt = choice !== undefined || choiceCustomText !== undefined;
  const confirmedChoice = controlledReceipt ? choice ?? [] : confirmed?.ids;
  const confirmedText = controlledReceipt ? choiceCustomText : confirmed?.text;

  if (confirmedChoice !== undefined) {
    const chosen = options.filter((option) =>
      confirmedChoice.includes(option.id),
    );
    return (
      <div
        data-slot="option-list"
        data-state="receipt"
        className={root}
        {...props}
        {...focusHandlers}
        ref={setReceiptRef}
        tabIndex={-1}
      >
        {chosen.length === 0 && !confirmedText ? (
          <span className={cn(mono, "text-muted-foreground px-2 py-2")}>
            Nothing selected
          </span>
        ) : (
          chosen.map((option) => (
            <div key={option.id} className={cn(row, "text-foreground/70")}>
              <span className="flex h-5 w-3.5 shrink-0 items-center justify-center">
                <CheckIcon
                  aria-hidden
                  className="text-muted-foreground size-3.5"
                />
                <span className="sr-only">已选择：</span>
              </span>
              <OptionText option={option} />
            </div>
          ))
        )}
        {confirmedText ? (
          <p className="px-2 py-2 text-[13.5px] whitespace-pre-wrap break-words">{confirmedText}</p>
        ) : null}
      </div>
    );
  }

  if (!onConfirm) {
    return (
      <div
        data-slot="option-list"
        className={root}
        {...props}
        {...focusHandlers}
      >
        {options.map((option) => (
          <div
            key={option.id}
            className={cn(row, option.disabled && "text-muted-foreground")}
          >
            <OptionText option={option} />
          </div>
        ))}
      </div>
    );
  }

  const locked = pending !== null;
  const capacity = options.length + Number(Boolean(customOption));
  const max = Math.floor(clamp(maxSelections ?? capacity, 0, capacity));
  const min = Math.floor(clamp(minSelections, 0, max));
  const optionIds = new Set(options.map((option) => option.id));
  const selectedIds = selected.filter((id) => optionIds.has(id));

  const customText = customOption && customOpen ? draft.trim() : "";
  const customLabel = customOption?.label ?? "自定义回答";
  const editingSingleCustom = !multiple && Boolean(customOption) && customOpen;

  const commit = (ids: string[], text?: string) => {
    if (submitting.current) return;
    submitting.current = true;
    setPending(ids);
    setError(null);
    void (async () => {
      try {
        if (text) await onConfirm(ids, text);
        else await onConfirm(ids);
        setConfirmed({ ids, text });
      } catch (commitError) {
        submitting.current = false;
        setPending(null);
        setError(
          commitError instanceof Error
            ? commitError.message
            : String(commitError),
        );
      }
    })();
  };

  const toggle = (id: string) => {
    if (locked) return;
    setSelected((current) => {
      const available = current.filter((value) => optionIds.has(value));
      return available.includes(id)
        ? available.filter((value) => value !== id)
        : available.length + Number(Boolean(customText)) < max
          ? [...available, id]
          : available;
    });
  };

  const count = selectedIds.length + Number(Boolean(customText));
  const canConfirm = !locked && (multiple ? count >= min && count <= max : Boolean(customText));

  return (
    <div
      role="group"
      data-slot="option-list"
      data-state={locked ? "pending" : "open"}
      aria-busy={locked || undefined}
      className={root}
      {...props}
      {...focusHandlers}
    >
      {options.map((option) => {
        const isSelected = multiple
          ? selectedIds.includes(option.id)
          : (pending ?? selected).includes(option.id);
        const unavailable =
          option.disabled === true || editingSingleCustom || (multiple && !isSelected && count >= max);
        return (
          <button
            key={option.id}
            type="button"
            {...(multiple
              ? { role: "checkbox", "aria-checked": isSelected }
              : {})}
            aria-disabled={unavailable || locked || undefined}
            disabled={option.disabled}
            onClick={() => {
              if (unavailable) return;
              if (multiple) toggle(option.id);
              else commit([option.id]);
            }}
            className={cn(
              row,
              isSelected
                ? "bg-foreground/[0.06]"
                : !unavailable && !locked && "hover:bg-foreground/[0.035]",
              unavailable ? "text-muted-foreground" : "text-foreground/90",
              (unavailable || locked) && "cursor-default",
            )}
          >
            {multiple ? (
              <span
                aria-hidden
                className="flex h-5 w-3.5 shrink-0 items-center justify-center"
              >
                <span
                  className={cn(
                    "flex size-3.5 items-center justify-center rounded-[5px] border transition-colors",
                    isSelected
                      ? "border-foreground bg-foreground"
                      : "border-foreground/15",
                  )}
                >
                  {isSelected ? (
                    <CheckIcon className="fade-in zoom-in-90 animate-in text-background size-2.5 duration-200 motion-reduce:animate-none" />
                  ) : null}
                </span>
              </span>
            ) : pending?.includes(option.id) ? (
              <span
                aria-hidden
                className="flex h-5 w-3.5 shrink-0 items-center justify-center"
              >
                <Loader2Icon className="text-muted-foreground size-3.5 animate-spin motion-reduce:animate-none" />
              </span>
            ) : null}
            <OptionText option={option} />
          </button>
        );
      })}
      {customOption ? (
        <>
          <button
            type="button"
            className={row}
            disabled={locked}
            aria-expanded={customOpen}
            aria-controls={customOpen ? inputId : undefined}
            onClick={() => setCustomOpen((open) => !open)}
          >
            {customLabel}
          </button>
          {customOpen ? (
            <textarea
              id={inputId}
              aria-label={customLabel}
              placeholder={customOption.placeholder}
              value={draft}
              disabled={locked}
              autoFocus
              rows={2}
              onChange={(event) => setDraft(event.currentTarget.value)}
              className="mx-2 min-w-0 rounded-lg border border-border bg-background px-2 py-1.5 text-sm"
            />
          ) : null}
        </>
      ) : null}
      {error ? (
        <p
          role="alert"
          className="px-2 pb-1 text-xs break-words text-red-600 dark:text-red-400"
        >
          {error}
        </p>
      ) : null}
      {multiple || editingSingleCustom ? (
        <div className="flex items-center justify-between gap-3 px-2 pt-1.5 pb-1">
          <span className={cn(mono, "text-muted-foreground tabular-nums")}>
            {multiple ? `${count} / ${max}` : null}
          </span>
          <button
            type="button"
            aria-disabled={!canConfirm || undefined}
            onClick={() => {
              if (!canConfirm) return;
              commit(
                multiple ? options.filter((option) => selectedIds.includes(option.id)).map((option) => option.id) : [],
                customText || undefined,
              );
            }}
            className={cn(
              inkButton,
              "flex h-8 items-center gap-1.5 rounded-full px-3.5 text-xs font-medium",
              !canConfirm && "cursor-default opacity-40 hover:opacity-40",
            )}
          >
            {locked ? (
              <Loader2Icon
                aria-hidden
                className="size-3.5 animate-spin motion-reduce:animate-none"
              />
            ) : null}
            {confirmLabel}
          </button>
        </div>
      ) : null}
    </div>
  );
}
