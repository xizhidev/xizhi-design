"use client";

import { useId, useState, type ComponentProps } from "react";
import { CheckIcon, ChevronRightIcon, Loader2Icon, XIcon } from "lucide-react";
import { cn } from "../../lib/cn.js";
import { mono, paper } from "../surfaces.js";

export type GroupedToolState = "running" | "done" | "failed";

export interface GroupedTool {
  id: string;
  name: string;
  target: string;
  state: GroupedToolState;
  durationMs?: number;
}

export function ToolGroup({
  label,
  tools,
  open: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  presentation = "card",
  className,
  ...props
}: Omit<
  ComponentProps<"div">,
  "children" | "label" | "tools" | "open" | "onOpenChange"
> & {
  label: string;
  tools: readonly GroupedTool[];
  open?: boolean;
  defaultOpen?: boolean;
  presentation?: "card" | "inline";
  onOpenChange?: (open: boolean) => void;
}) {
  const [internalOpen, setInternalOpen] = useState(defaultOpen);
  const open = controlledOpen ?? internalOpen;

  function changeOpen(next: boolean) {
    if (controlledOpen === undefined) setInternalOpen(next);
    onOpenChange?.(next);
  }

  const contentId = useId();
  const interactive = controlledOpen === undefined || onOpenChange !== undefined;
  const inline = presentation === "inline";
  const running = tools.filter((tool) => tool.state === "running").length;
  const failed = tools.filter((tool) => tool.state === "failed").length;
  const headerClassName = cn(
    "flex items-center gap-2.5 px-3.5 py-2.5 text-start",
    inline && "rounded-md text-muted-foreground",
    interactive && "hover:bg-foreground/[0.03] transition-colors",
  );
  const header = (
    <>
      <ChevronRightIcon
        className={cn(
          "text-muted-foreground size-3 shrink-0 transition-transform duration-200 motion-reduce:transition-none",
          open && "rotate-90",
          inline && "order-last",
        )}
      />
      <span className="min-w-0 flex-1 truncate text-[13.5px]">{label}</span>
      {!inline && <span className={cn(mono, "text-muted-foreground shrink-0 tabular-nums")}>
        {running > 0
          ? `${tools.length - running}/${tools.length}`
          : failed > 0
            ? `${failed} failed`
            : `${tools.length} done`}
      </span>}
      {running > 0 ? (
        <Loader2Icon className="text-muted-foreground size-3.5 shrink-0 animate-spin motion-reduce:animate-none" />
      ) : failed > 0 ? (
        <XIcon className="size-3.5 shrink-0 text-red-500" />
      ) : (
        <CheckIcon className="size-3.5 shrink-0 text-[color:var(--ai-element-success-foreground)]" />
      )}
    </>
  );

  return (
    <div
      data-slot="tool-group"
      className={cn(
        "flex w-full flex-col",
        inline ? "border-s border-border ps-3" : cn(paper, "max-w-sm overflow-hidden rounded-2xl"),
        className,
      )}

      {...props}
    >
      {interactive ? (
        <button
          type="button"
          aria-expanded={open}
          aria-controls={contentId}
          onClick={() => changeOpen(!open)}
          className={headerClassName}
        >
          {header}
        </button>
      ) : (
        <div className={headerClassName}>{header}</div>
      )}

      <div id={contentId} hidden={!open}>
        <div className={cn("fade-in slide-in-from-top-1 animate-in flex flex-col duration-200", !inline && "border-foreground/[0.06] border-t")}>
          {tools.map((tool) => (
            <div
              key={tool.id}
              className="flex items-center gap-2.5 px-3.5 py-2"
            >
              <span className="flex size-3.5 shrink-0 items-center justify-center">
                {tool.state === "running" ? (
                  <Loader2Icon className="text-muted-foreground size-3 animate-spin motion-reduce:animate-none" />
                ) : tool.state === "failed" ? (
                  <XIcon className="size-3 text-red-500" />
                ) : (
                  <CheckIcon className="size-3 text-[color:var(--ai-element-success-foreground)]" />
                )}
              </span>
              <span className={cn(mono, "text-muted-foreground shrink-0")}>
                {tool.name}
              </span>
              <span className="text-foreground/80 min-w-0 flex-1 truncate text-[13px]">
                {tool.target}
              </span>
              {tool.durationMs !== undefined && (
                <span
                  className={cn(
                    mono,
                    "text-muted-foreground shrink-0 tabular-nums",
                  )}
                >
                  {tool.durationMs}ms
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
