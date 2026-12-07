"use client";

import type { ComponentProps } from "react";
import type { LucideIcon } from "lucide-react";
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

export function SlashCommands({
  commands, activeName, onSelect,
}: {
  commands: readonly ComposerCommand[];
  activeName?: string;
  onSelect: (name: string) => void;
}) {
  if (!commands.length) return null;

  return (
    <div role="group" aria-label="斜杠命令" className="grid gap-1 rounded-xl border border-border bg-popover p-2">
      {commands.map((command) => (
        <ComposerCommandItem key={command.name} command={command} active={command.name === activeName} onClick={() => onSelect(command.name)} />
      ))}
    </div>
  );
}
