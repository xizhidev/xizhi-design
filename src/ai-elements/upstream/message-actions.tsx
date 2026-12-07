"use client";

import type { ComponentProps, ReactElement, ReactNode } from "react";
import {
  CheckIcon,
  CopyIcon,
  EllipsisIcon,
  PencilIcon,
  RefreshCwIcon,
  ShareIcon,
  SplitIcon,
  ThumbsDownIcon,
  ThumbsUpIcon,
  Volume2Icon,
} from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "../../components/dropdown-menu.js";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "../../components/tooltip.js";
import { cn } from "../../lib/cn.js";
import { ghostButton, iconSwap, iconSwapIn, iconSwapOut } from "../surfaces.js";

export type Reaction = "up" | "down" | null;

export interface MessageActionsProps extends Omit<
  ComponentProps<"div">,
  "children"
> {
  copied: boolean;
  variant?: "assistant" | "user";
  reaction?: Reaction;
  regenerating?: boolean;
  timestamp?: Date | string;
  timestampLabel?: string;
  showTimestamp?: boolean;
  afterCopy?: ReactNode;
  showCopy?: boolean;
  showReactions?: boolean;
  copyLabel?: string;
  copiedLabel?: string;
  helpfulLabel?: string;
  unhelpfulLabel?: string;
  regenerateLabel?: string;
  moreLabel?: string;
  readAloudLabel?: string;
  shareLabel?: string;
  branchLabel?: string;
  editLabel?: string;
  onCopy: () => void;
  onReactionChange?: (reaction: Reaction) => void;
  onEdit?: () => void;
  onRegenerate?: () => void;
  onMore?: () => void;
  onReadAloud?: () => void;
  onShare?: () => void;
  onBranch?: () => void;
}

function ActionTooltip({ label, children }: { label: string; children: ReactElement }) {
  return (
    <Tooltip>
      <TooltipTrigger render={children} />
      <TooltipContent>{label}</TooltipContent>
    </Tooltip>
  );
}

export function MessageActions({
  copied,
  variant = "assistant",
  reaction = null,
  regenerating,
  timestamp,
  timestampLabel,
  showTimestamp = true,
  afterCopy,
  showCopy = true,
  showReactions = true,
  copyLabel = variant === "user" ? "复制消息" : "复制回复",
  copiedLabel = "已复制",
  helpfulLabel = "有帮助",
  unhelpfulLabel = "没有帮助",
  regenerateLabel = "重新生成回复",
  moreLabel = "更多操作",
  readAloudLabel = "朗读回复",
  shareLabel = "分享回复",
  branchLabel = "在新对话中分支",
  editLabel = "编辑消息",
  onCopy,
  onReactionChange,
  onEdit,
  onRegenerate,
  onMore,
  onReadAloud,
  onShare,
  onBranch,
  className,
  ...props
}: MessageActionsProps) {
  const date = timestamp ? new Date(timestamp) : undefined;
  const validDate = date && Number.isFinite(date.getTime()) ? date : undefined;
  const timeLabel = timestampLabel ?? (validDate ? new Intl.DateTimeFormat(undefined, {
    hour: "numeric", minute: "2-digit",
  }).format(validDate) : undefined);
  const buttonClassName = cn(ghostButton, "size-7");
  const isUser = variant === "user";
  const showFeedback = !isUser && showReactions && onReactionChange;
  const time = showTimestamp && timeLabel && (
    <time
      dateTime={validDate?.toISOString()}
      className={cn(
        "shrink-0 whitespace-nowrap text-xs tabular-nums text-muted-foreground opacity-0 group-hover/message-actions:opacity-100 group-has-[:focus-visible]/message-actions:opacity-100 group-has-[[data-popup-open]]/message-actions:opacity-100 group-hover/message:opacity-100 pointer-coarse:opacity-100",
        isUser ? "me-2" : "ms-2",
      )}
    >
      {timeLabel}
    </time>
  );

  return (
    <div
      data-slot="message-actions"
      className={cn("group/message-actions flex flex-wrap items-center gap-px", isUser && "justify-end", className)}
      {...props}
    >
      <TooltipProvider delay={350}>
        {isUser && time}
        {showCopy && <ActionTooltip label={copied ? copiedLabel : copyLabel}><button
          type="button"
          aria-label={copied ? copiedLabel : copyLabel}
          onClick={onCopy}
          className={cn(
            buttonClassName,
            "grid place-items-center",
            copied && "text-[color:var(--ai-element-success-foreground)]",
          )}
        >
          <CopyIcon
            className={cn(
              iconSwap,
              "size-3.5",
              copied ? iconSwapOut : iconSwapIn,
            )}
          />
          <CheckIcon
            className={cn(
              iconSwap,
              "size-3.5",
              copied ? iconSwapIn : iconSwapOut,
            )}
          />
        </button></ActionTooltip>}
        {isUser && onEdit && <ActionTooltip label={editLabel}>
          <button type="button" aria-label={editLabel} className={buttonClassName} onClick={onEdit}>
            <PencilIcon className="size-3.5" />
          </button>
        </ActionTooltip>}
        {!isUser && afterCopy}
        {showFeedback && <ActionTooltip label={helpfulLabel}><button
          type="button"
          aria-label={helpfulLabel}
          aria-pressed={reaction === "up"}
          onClick={() => showFeedback(reaction === "up" ? null : "up")}
          className={cn(
            buttonClassName,
            reaction === "up" &&
              "bg-foreground/[0.06] text-foreground/90 dark:bg-foreground/[0.09]",
          )}
        >
          <ThumbsUpIcon className="size-3.5" />
        </button></ActionTooltip>}
        {showFeedback && <ActionTooltip label={unhelpfulLabel}><button
          type="button"
          aria-label={unhelpfulLabel}
          aria-pressed={reaction === "down"}
          onClick={() => showFeedback(reaction === "down" ? null : "down")}
          className={cn(
            buttonClassName,
            reaction === "down" &&
              "bg-foreground/[0.06] text-foreground/90 dark:bg-foreground/[0.09]",
          )}
        >
          <ThumbsDownIcon className="size-3.5" />
        </button></ActionTooltip>}
        {!isUser && onRegenerate && <ActionTooltip label={regenerateLabel}><button
          type="button"
          aria-label={regenerateLabel}
          onClick={onRegenerate}
          className={buttonClassName}
        >
          <RefreshCwIcon
            className={cn(
              "size-3.5",
              regenerating && "animate-spin motion-reduce:animate-none",
            )}
          />
        </button></ActionTooltip>}
        {!isUser && onReadAloud && <ActionTooltip label={readAloudLabel}>
          <button type="button" aria-label={readAloudLabel} className={buttonClassName} onClick={onReadAloud}>
            <Volume2Icon className="size-3.5" />
          </button>
        </ActionTooltip>}
        {!isUser && onShare && <ActionTooltip label={shareLabel}>
          <button type="button" aria-label={shareLabel} className={buttonClassName} onClick={onShare}>
            <ShareIcon className="size-3.5" />
          </button>
        </ActionTooltip>}
        {!isUser && (onBranch ? (
          <DropdownMenu>
            <ActionTooltip label={moreLabel}>
              <DropdownMenuTrigger aria-label={moreLabel} className={cn(buttonClassName, "data-popup-open:bg-accent data-popup-open:text-accent-foreground")}>
                <EllipsisIcon className="size-3.5" />
              </DropdownMenuTrigger>
            </ActionTooltip>
            <DropdownMenuContent>
              <DropdownMenuItem onClick={onBranch}>
                <SplitIcon aria-hidden="true" className="size-3.5" />
                {branchLabel}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        ) : onMore && <ActionTooltip label={moreLabel}><button
          type="button"
          aria-label={moreLabel}
          onClick={onMore}
          className={buttonClassName}
        >
          <EllipsisIcon className="size-3.5" />
        </button></ActionTooltip>)}
        {!isUser && time}
      </TooltipProvider>
    </div>
  );
}
