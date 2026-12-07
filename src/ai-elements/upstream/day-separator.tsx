"use client";

import type { ComponentProps } from "react";
import { cn } from "../../lib/cn.js";
import { mono } from "../surfaces.js";

export interface DatedMessage {
  id: string;
  day: string;
  time: string;
  role: "user" | "assistant";
  text: string;
}

export type DaySeparatorLayout = {
  align?: "left" | "center" | "right";
  showLine?: boolean;
};

export function DaySeparatorLabel({
  day,
  align = "center",
  showLine = true,
  className,
  ...props
}: Omit<ComponentProps<"div">, "children"> & DaySeparatorLayout & { day: string }) {
  return (
    <div
      role="separator"
      data-align={align}
      data-show-line={showLine}
      className={cn("yw-day-separator", className)}
      {...props}
    >
      <span className={mono} dir="auto">{day}</span>
    </div>
  );
}

export function DaySeparator({
  messages,
  align,
  showLine,
  className,
  ...props
}: Omit<ComponentProps<"div">, "children" | "messages"> & DaySeparatorLayout & {
  messages: readonly DatedMessage[];
}) {
  let lastDay = "";

  return (
    <div
      data-slot="day-separator"
      className={cn("flex w-full max-w-sm flex-col gap-2", className)}

      {...props}
    >
      {messages.map((message) => {
        const newDay = message.day !== lastDay;
        lastDay = message.day;

        return (
          <div key={message.id} className="flex flex-col gap-2">
            {newDay && (
              <DaySeparatorLabel
                day={message.day}
                align={align}
                showLine={showLine}
                className="yw-day-separator-in-list"
              />
            )}
            <div
              className={cn(
                "group flex items-baseline gap-2",
                message.role === "user" && "flex-row-reverse",
              )}
            >
              <span
                className={cn(
                  "max-w-[80%] text-[13.5px] leading-relaxed break-words",
                  message.role === "user"
                    ? "bg-foreground/[0.05] rounded-2xl px-3.5 py-2"
                    : "text-foreground/75",
                )}
              >
                {message.text}
              </span>
              <span
                className={cn(
                  mono,
                  "text-foreground/0 group-hover:text-foreground/30 shrink-0 tabular-nums transition-colors",
                )}
              >
                {message.time}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
