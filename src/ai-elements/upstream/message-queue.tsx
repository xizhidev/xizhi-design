"use client";

import type { ComponentProps } from "react";
import { ArrowUpIcon, ChevronRightIcon, CornerDownLeftIcon, EllipsisIcon, PencilIcon, Trash2Icon } from "lucide-react";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "../../components/collapsible.js";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "../../components/dropdown-menu.js";
import { cn } from "../../lib/cn.js";
import { ghostButton } from "../surfaces.js";

export interface QueuedMessage {
  id: string;
  text: string;
}

export function MessageQueue({
  running,
  queued,
  onCancel,
  onPrioritize,
  onSendNow,
  onEdit,
  runningLabel = "运行中",
  queuedLabel = "待发送",
  sendsLabel = "当前任务完成后发送",
  className,
  ...props
}: Omit<
  ComponentProps<"div">,
  "children" | "running" | "queued" | "onCancel"
> & {
  running: string;
  queued: readonly QueuedMessage[];
  runningLabel?: string;
  queuedLabel?: string;
  sendsLabel?: string;
  onCancel?: (id: string) => void;
  onPrioritize?: (id: string) => void;
  onSendNow?: (id: string) => void;
  onEdit?: (id: string) => void;
}) {
  return (
    <div
      data-slot="message-queue"
      className={cn("w-full max-w-sm rounded-xl border border-border bg-card p-1", className)}
      {...props}
    >
      <Collapsible defaultOpen>
        {queued.length > 0 && (
          <>
            <CollapsibleTrigger className="group/queue-header flex w-full items-center gap-1.5 rounded-lg px-2 py-1.5 text-xs text-muted-foreground hover:bg-muted focus-visible:outline focus-visible:outline-ring">
              <ChevronRightIcon aria-hidden="true" className="size-3 group-data-[panel-open]/queue-header:rotate-90" />
              <span>{queued.length} {queuedLabel}</span>
              <span className="ms-auto hidden sm:inline">{sendsLabel}</span>
            </CollapsibleTrigger>
            <CollapsibleContent>
              <ul className="grid gap-px">
                {queued.map((message, index) => (
                  <li key={message.id} className="group/queue-row flex min-h-8 flex-wrap items-center gap-x-2 rounded-md px-2 py-0.5 hover:bg-muted focus-within:bg-muted">
                    <span aria-hidden="true" className="size-2 shrink-0 rounded-full border border-muted-foreground" />
                    <span className="min-w-0 flex-1 basis-24 break-words text-sm">{message.text}</span>
                    <div className="ms-auto flex max-w-full flex-wrap items-center gap-px pointer-fine:opacity-0 group-hover/queue-row:opacity-100 group-focus-within/queue-row:opacity-100 group-has-[[data-popup-open]]/queue-row:opacity-100">
                      {onSendNow && (
                        <button type="button" aria-label={`立即发送「${message.text}」`}
                          onClick={() => onSendNow(message.id)} className={cn(ghostButton, "h-7 gap-1 px-2 text-xs")}>
                          立即发送 <CornerDownLeftIcon aria-hidden="true" className="size-3" />
                        </button>
                      )}
                      {onEdit && (
                        <button type="button" aria-label={`编辑待发送消息「${message.text}」`} title="编辑待发送消息"
                          onClick={() => onEdit(message.id)} className={cn(ghostButton, "size-7")}>
                          <PencilIcon aria-hidden="true" className="size-3.5" />
                        </button>
                      )}
                      {onCancel && (
                        <button type="button" aria-label={`移除待发送消息「${message.text}」`} title="移除待发送消息"
                          onClick={() => onCancel(message.id)} className={cn(ghostButton, "size-7")}>
                          <Trash2Icon aria-hidden="true" className="size-3.5" />
                        </button>
                      )}
                      {onPrioritize && (
                        <DropdownMenu>
                          <DropdownMenuTrigger aria-label={`待发送消息「${message.text}」的更多操作`}
                            className={cn(ghostButton, "size-7")}>
                            <EllipsisIcon aria-hidden="true" className="size-3.5" />
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem disabled={index === 0} onClick={() => onPrioritize(message.id)}>
                              <ArrowUpIcon aria-hidden="true" className="size-3.5" />
                              {index === 0 ? "已排在首位" : "设为下一条发送"}
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </CollapsibleContent>
          </>
        )}
      </Collapsible>
      {running && (
        <div className="flex items-center gap-2 px-2 py-1.5 text-xs text-muted-foreground">
          <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-primary" />
          <span className="min-w-0 flex-1 truncate">{running}</span>
          <span>{runningLabel}</span>
        </div>
      )}
    </div>
  );
}
