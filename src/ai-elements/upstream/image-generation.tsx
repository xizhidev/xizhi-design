"use client";

import type { ComponentProps } from "react";
import { RefreshCwIcon } from "lucide-react";
import { cn } from "../../lib/cn.js";
import { ghostButton, mono, paper, ShimmerLabel } from "../surfaces.js";

const DOTS = Array.from({ length: 64 }, (_, i) => i);

export function ImageGeneration({
  prompt,
  generating,
  image,
  failed,
  onRegenerate,
  className,
  ...props
}: Omit<
  ComponentProps<"div">,
  "children" | "prompt" | "generating" | "onRegenerate"
> & {
  prompt: string;
  generating: boolean;
  image?: string;
  failed?: boolean;
  onRegenerate?: () => void;
}) {
  return (
    <div
      data-slot="image-generation"
      className={cn("flex w-52 flex-col gap-2.5", className)}

      {...props}
    >
      <div
        className={cn(
          paper,
          "relative aspect-square w-full overflow-hidden rounded-2xl",
        )}
      >
        <div
          className="absolute inset-0 grid grid-cols-8 place-items-center p-6"
          aria-hidden
        >
          {DOTS.map((dot) => {
            const row = Math.floor(dot / 8);
            const col = dot % 8;
            return (
              <span
                key={dot}
                className={cn(
                  "bg-foreground/20 size-1 rounded-full transition-opacity duration-500",
                  generating
                    ? "animate-pulse motion-reduce:animate-none"
                    : "opacity-0",
                )}
                style={{ animationDelay: `${(row + col) * 90}ms` }}
              />
            );
          })}
        </div>
        <div
          aria-hidden
          className={cn(
            "absolute inset-0 transition-[opacity,filter] duration-1000 ease-out motion-reduce:transition-none",
            generating || failed ? "opacity-0 blur-xl" : "blur-0 opacity-100",
          )}
          style={{
            background:
              "radial-gradient(120% 90% at 20% 100%, color-mix(in srgb, var(--primary) 70%, var(--foreground)) 0%, transparent 55%), radial-gradient(110% 80% at 85% 90%, color-mix(in srgb, var(--primary) 60%, transparent) 0%, transparent 60%), radial-gradient(130% 100% at 60% 0%, var(--card) 0%, var(--accent) 45%, transparent 75%), linear-gradient(to top, var(--primary), var(--card))",
          }}
        />
        {!generating && image && <img src={image} alt={prompt} className="fade-in animate-in absolute inset-0 size-full object-cover duration-700 motion-reduce:animate-none" />}
        {!failed && <span
          className={cn(
            mono,
            "absolute end-2.5 top-2.5 tabular-nums",
            generating ? "text-muted-foreground" : "text-white/70",
          )}
        >
          1024 × 1024
        </span>}
      </div>
      <div className="flex items-center justify-between gap-2">
        <p className="text-muted-foreground min-w-0 flex-1 truncate text-xs">
          {failed ? <span role="alert">图片生成失败</span> : generating ? (
            <ShimmerLabel className="relative">正在生成</ShimmerLabel>
          ) : (
            prompt
          )}
        </p>
        {onRegenerate && (
          <button
            type="button"
            aria-label="重新生成图片"
            aria-hidden={generating || undefined}
            disabled={generating}
            onClick={onRegenerate}
            className={cn(
              ghostButton,
              "size-6 shrink-0",
              generating && "pointer-events-none opacity-0",
            )}
          >
            <RefreshCwIcon className="size-3" />
          </button>
        )}
      </div>
    </div>
  );
}
