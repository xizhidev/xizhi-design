'use client';

import { useMemo, type ComponentProps } from 'react';
import { cn } from './cn.js';
import { take } from './range.js';

export interface Segment { text: string; mono?: boolean }

function tokens(text: string) {
  return text.match(/[\u3400-\u9fff]|[^\s\u3400-\u9fff]+/g) ?? [];
}

/** 返回与流式文本渲染一致的词元数量，中文按字计数。 */
export function countStreamingTokens(segments: readonly Segment[]) {
  return segments.reduce((count, segment) => count + tokens(segment.text).length, 0);
}

export function StreamingText({ segments, count, streaming, className, ...props }: Omit<ComponentProps<'p'>, 'children'> & {
  segments: Segment[];
  count: number;
  streaming: boolean;
}) {
  const words = useMemo(() => segments.flatMap(segment => tokens(segment.text).map(word => ({ word, mono: segment.mono ?? false }))), [segments]);
  const shown = take(words, count);
  return <p data-slot="streaming-text" className={cn('max-w-sm text-pretty text-sm leading-relaxed', className)} {...props}>
    {shown.map(({ word, mono: isMono }, index) => {
      const fresh = streaming && shown.length - 1 - index < 2;
      const cjk = /[\u3400-\u9fff]/.test(word);
      return <span key={index} className="fade-in animate-in fill-mode-both duration-500 motion-reduce:animate-none">
        <span className={cn("transition-colors duration-700 motion-reduce:transition-none", fresh && 'text-[color:var(--ai-element-accent-foreground)]', isMono && 'rounded-md bg-foreground/[0.06] px-1.5 py-0.5 font-mono text-[0.85em]')}>{word}</span>
        {cjk ? '' : ' '}
      </span>;
    })}
    {streaming && shown.length > 0 && <span aria-hidden className="ml-0.5 inline-block h-4 w-0.5 motion-safe:animate-pulse rounded-full bg-primary" />}
  </p>;
}
