import type { ReactNode } from 'react';
import { cn } from '../lib/cn.js';

export function Tabs({ children }: { children: ReactNode }) {
  return <div className="tabs inline-flex w-fit items-center gap-1 rounded-lg border border-border bg-muted p-1">{children}</div>;
}

export function TabsTrigger({
  active,
  children,
  onClick,
}: {
  active: boolean;
  children: ReactNode;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      className={cn(
        "cursor-pointer rounded-md px-3 py-1.5 text-sm font-medium text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring aria-pressed:bg-card aria-pressed:text-card-foreground aria-pressed:shadow-sm",
        active && "active",
      )}
      onClick={onClick}
    >
      {children}
    </button>
  );
}
