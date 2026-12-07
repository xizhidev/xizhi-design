"use client";

import {
  useCallback,
  useRef,
  useState,
  type ComponentProps,
  type KeyboardEvent,
} from "react";
import { Bookmark } from "lucide-react";
import { Button } from "../../components/button.js";
import { PreviewCard } from "@base-ui/react/preview-card";
import { cn } from "../../lib/cn.js";
import { floating } from "../surfaces.js";
import { clamp } from "../range.js";

export interface ConversationMapEntry {
  id: string;
  title: string;
  preview?: string;
}

const TICK = '[data-slot="conversation-map-tick"]';

export function ConversationMap({
  entries,
  activeId,
  visibleIds,
  bookmarkedIds,
  onBookmarkChange,
  onSelect,
  side = "right",
  className,
  onKeyDown,
  ...props
}: Omit<ComponentProps<"nav">, "children" | "onSelect"> & {
  entries: readonly ConversationMapEntry[];
  activeId?: string | undefined;
  visibleIds?: readonly string[] | undefined;
  onSelect?: ((id: string) => void) | undefined;
  side?: "left" | "right";
  bookmarkedIds?: readonly string[];
  onBookmarkChange?: (id: string, bookmarked: boolean) => void;
}) {
  const railRef = useRef<HTMLElement>(null);
  const [handle] = useState(() =>
    PreviewCard.createHandle<ConversationMapEntry>(),
  );
  const [focusedIndex, setFocusedIndex] = useState<number | null>(null);

  const saved = new Set(bookmarkedIds);
  const inView = new Set(visibleIds);
  const activeIndex = entries.findIndex((entry) => entry.id === activeId);
  const tabbableIndex = clamp(
    focusedIndex ?? Math.max(0, activeIndex),
    0,
    Math.max(0, entries.length - 1),
  );

  const handleKeyDown = useCallback(
    (event: KeyboardEvent<HTMLElement>) => {
      onKeyDown?.(event);
      if (event.defaultPrevented) return;

      const ticks = railRef.current?.querySelectorAll<HTMLElement>(TICK);
      if (!ticks?.length) return;

      const current = Array.prototype.indexOf.call(ticks, event.target);
      if (current === -1) return;

      const next = {
        ArrowUp: current - 1,
        ArrowDown: current + 1,
        Home: 0,
        End: ticks.length - 1,
      }[event.key];
      if (next === undefined) return;

      event.preventDefault();
      ticks[clamp(next, 0, ticks.length - 1)]?.focus();
    },
    [onKeyDown],
  );

  return (
    <nav
      data-slot="conversation-map"
      ref={railRef}
      aria-label="会话地图"
      onKeyDown={handleKeyDown}
      className={cn(
        "group/rail flex h-full w-6 flex-col justify-center gap-0.5",
        className,
      )}
      {...props}
    >
      {entries.map((entry, index) => {
        const current = index === activeIndex;
        const onScreen = current || inView.has(entry.id);
        const bookmarked = saved.has(entry.id);
        return (
          <PreviewCard.Trigger
            key={entry.id}
            handle={handle}
            payload={entry}
            delay={55}
            closeDelay={180}
            render={<button type="button" />}
            data-slot="conversation-map-tick"
            data-active={current ? "" : undefined}
            data-in-view={onScreen ? "" : undefined}
            aria-label={entry.title}
            aria-description={bookmarked ? "已收藏" : undefined}
            aria-current={current ? "true" : undefined}
            aria-keyshortcuts={onBookmarkChange ? "B" : undefined}
            onKeyDown={onBookmarkChange ? (event) => {
              if (event.key.toLowerCase() !== "b" || event.repeat || event.altKey || event.ctrlKey || event.metaKey) return;
              event.preventDefault();
              onBookmarkChange(entry.id, !bookmarked);
            } : undefined}
            tabIndex={index === tabbableIndex ? 0 : -1}
            onFocus={() => setFocusedIndex(index)}
            onClick={onSelect ? () => onSelect(entry.id) : undefined}
            // Preserve the hit area when the parent has no explicit height.
            className="group flex min-h-3 max-h-3.5 flex-1 items-center outline-none"
          >
            {/* At rest every tick is the same short length and only weight and
                depth separate the tiers. Pointing at the rail grows them out by
                tier, and the one actually under the pointer reaches full length
                so the rail says which turn the card belongs to. */}
            <span
              className={cn(
                "w-3 shrink-0 rounded-full transition-[width,height,background-color] duration-150 ease-out motion-reduce:transition-none",
                current
                  ? "bg-foreground/90 h-[3px] group-focus-within/rail:w-6 group-hover/rail:w-6"
                  : cn(
                      "group-hover:bg-foreground/70 group-focus-visible:bg-foreground/70 h-0.5",
                      "group-hover:w-6! group-focus-visible:w-6!",
                      onScreen
                        ? "bg-foreground/50 group-focus-within/rail:w-[18px] group-hover/rail:w-[18px]"
                        : "bg-foreground/15",
                    ),
              )}
            />
            {bookmarked && (
              <span
                data-slot="conversation-map-bookmark-dot"
                aria-hidden="true"
                className="pointer-events-none ms-0.5 size-1 shrink-0 rounded-full bg-foreground/80 forced-colors:bg-[CanvasText]"
              />
            )}
          </PreviewCard.Trigger>
        );
      })}

      <PreviewCard.Root handle={handle}>
        {({ payload }) => (
          <PreviewCard.Portal>
            <PreviewCard.Positioner side={side} sideOffset={7}>
              <PreviewCard.Popup
                className={cn(
                  floating,
                  "z-50 w-72 max-w-[calc(100vw-2rem)] origin-(--transform-origin) rounded-2xl p-3.5 outline-none",
                  "transition-[opacity,scale,translate] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none",
                  "data-[starting-style]:translate-y-0.5 data-[starting-style]:scale-[0.98] data-[starting-style]:opacity-0",
                  "data-[ending-style]:translate-y-0.5 data-[ending-style]:scale-[0.98] data-[ending-style]:opacity-0",
                )}
              >
                <div className="flex items-start justify-between gap-2">
                  <p className="line-clamp-2 text-[13px] leading-snug font-medium">{payload?.title}</p>
                  {payload && onBookmarkChange && (
                    <Button type="button" size="icon-xs" variant="ghost"
                      aria-pressed={saved.has(payload.id)}
                      aria-label={saved.has(payload.id) ? "取消收藏" : "收藏"}
                      onClick={() => onBookmarkChange(payload.id, !saved.has(payload.id))}>
                      <Bookmark aria-hidden="true" className={saved.has(payload.id) ? "fill-current" : undefined} />
                    </Button>
                  )}
                </div>
                {payload?.preview && (
                  <p className="text-muted-foreground mt-1 line-clamp-3 text-[13px] leading-relaxed">
                    {payload.preview}
                  </p>
                )}
              </PreviewCard.Popup>
            </PreviewCard.Positioner>
          </PreviewCard.Portal>
        )}
      </PreviewCard.Root>
    </nav>
  );
}
