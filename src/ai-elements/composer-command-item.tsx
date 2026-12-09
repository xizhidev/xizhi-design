"use client";

import { useEffect, useRef, type ComponentProps } from "react";
import type { LucideIcon } from "lucide-react";
import { Popover } from "@base-ui/react/popover";
import { cn } from "../lib/cn.js";

// assistant-ui Elements, MIT. See adjacent LICENSE.
// https://github.com/assistant-ui/assistant-ui/blob/303ecb863cc7f10209c13d3763d498c1a76a3f61/packages/ui/src/components/react/assistant-ui/elements/composer.tsx
const field = "bg-foreground/[0.04]";

export interface ComposerCommand {
  name: string;
  description: string;
  icon: LucideIcon;
}

function ComposerMenuItem({
  active = false,
  className,
  ...props
}: ComponentProps<"button"> & { active?: boolean }) {
  return (
    <button
      type="button"
      data-slot="composer-menu-item"
      data-active={active || undefined}
      aria-current={active || undefined}
      className={cn(
        "flex w-full items-center gap-2.5 rounded-[10px] px-2.5 py-2 text-[13.5px] transition-colors",
        active ? field : "hover:bg-foreground/[0.04]",
        className,
      )}
      {...props}
    />
  );
}

export function ComposerCommandItem({
  command,
  active,
  ...props
}: Omit<ComponentProps<"button">, "children"> & {
  command: ComposerCommand;
  active: boolean;
}) {
  return (
    <ComposerMenuItem active={active} {...props}>
      <command.icon className="text-muted-foreground size-3.5 shrink-0" />
      <span className="font-medium">/{command.name}</span>
      <span className="text-muted-foreground flex-1 truncate text-start text-xs">
        {command.description}
      </span>
      {active && (
        <kbd className="bg-foreground/[0.06] text-muted-foreground rounded px-1 font-mono text-[10px]">
          ↵
        </kbd>
      )}
    </ComposerMenuItem>
  );
}

export interface SlashCommandsProps {
  commands: readonly ComposerCommand[];
  activeName?: string;
  onSelect: (name: string) => void;
  popover?: {
    anchor: NonNullable<Popover.Positioner.Props["anchor"]>;
    open: boolean;
    onOpenChange: (open: boolean) => void;
    collisionBoundary?: Popover.Positioner.Props["collisionBoundary"];
  };
}

export function SlashCommands({ commands, activeName, onSelect, popover }: SlashCommandsProps) {
  const popupRef = useRef<HTMLDivElement>(null);
  const popupOpen = popover?.open;
  useEffect(() => {
    const popup = popupRef.current;
    const active = popup?.querySelector('[data-active="true"]');
    if (!popupOpen || !popup || !active) return;
    const viewport = popup.getBoundingClientRect();
    const item = active.getBoundingClientRect();
    if (item.top < viewport.top) popup.scrollTop -= viewport.top - item.top;
    else if (item.bottom > viewport.bottom) popup.scrollTop += item.bottom - viewport.bottom;
  }, [activeName, popupOpen]);

  if (!commands.length) return null;

  const list = (
    <div role="group" aria-label="斜杠命令" className="grid gap-1 rounded-xl border border-border bg-popover p-2">
      {commands.map((command) => (
        <ComposerCommandItem key={command.name} command={command} active={command.name === activeName} onPointerDown={popover ? (event) => event.preventDefault() : undefined} onClick={() => onSelect(command.name)} />
      ))}
    </div>
  );
  if (!popover) return list;

  return (
    <Popover.Root open={popover.open} onOpenChange={popover.onOpenChange}>
      <Popover.Portal>
        <Popover.Positioner
          anchor={popover.anchor}
          collisionBoundary={popover.collisionBoundary}
          side="top"
          align="start"
          sideOffset={8}
          collisionPadding={8}
          collisionAvoidance={{ side: "flip", align: "shift", fallbackAxisSide: "none" }}
          className="isolate z-50"
        >
          <Popover.Popup
            ref={popupRef}
            aria-label="技能命令"
            initialFocus={false}
            finalFocus={false}
            className="max-h-[min(15rem,var(--available-height))] w-(--anchor-width) max-w-(--available-width) overflow-auto overscroll-contain rounded-xl shadow-md"
          >
            {list}
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  );
}
