'use client';

import { useEffect, useRef, useState, type ComponentPropsWithoutRef, type ReactNode } from 'react';
import { AppWindow, CircleAlert, LoaderCircle, Maximize, Minimize } from 'lucide-react';
import { cn } from '../lib/cn.js';

export type EmbeddedCardProps = Omit<ComponentPropsWithoutRef<'section'>, 'title'> & {
  children?: ReactNode;
  heading?: ReactNode;
  statusText?: string;
  error?: string;
  loading?: boolean;
  fallback?: string;
  fallbackLabel?: string;
  fullscreen?: boolean;
};

export function EmbeddedCard({
  children,
  heading,
  statusText,
  error,
  loading = false,
  fallback,
  fallbackLabel = '工具结果',
  fullscreen = true,
  className,
  onKeyDown,
  ...sectionProps
}: EmbeddedCardProps) {
  const card = useRef<HTMLElement>(null);
  const [nativeFullscreen, setNativeFullscreen] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const isExpanded = nativeFullscreen || expanded;
  const showFullscreen = fullscreen && children != null;
  const fullscreenLabel = isExpanded ? '退出全屏' : '全屏';

  useEffect(() => {
    const element = card.current;
    if (!element) return;
    const doc = element.ownerDocument;
    const sync = () => setNativeFullscreen(doc.fullscreenElement === element);
    doc.addEventListener('fullscreenchange', sync);
    return () => doc.removeEventListener('fullscreenchange', sync);
  }, []);

  async function toggleFullscreen() {
    const element = card.current;
    if (!element) return;
    if (expanded) {
      setExpanded(false);
    } else if (element.ownerDocument.fullscreenElement === element) {
      await element.ownerDocument.exitFullscreen();
    } else {
      try {
        await element.requestFullscreen();
      } catch {
        setExpanded(true);
      }
    }
  }

  const isLoading = loading && !error;
  const controls = showFullscreen && (
    <button type="button" className="yd-embedded-app-expand" aria-label={fullscreenLabel} title={fullscreenLabel}
      aria-pressed={isExpanded} onClick={() => void toggleFullscreen()}>
      {isExpanded ? <Minimize size={16} /> : <Maximize size={16} />}
    </button>
  );

  return (
    <section {...sectionProps} ref={card} data-expanded={isExpanded || undefined}
      onKeyDown={(event) => {
        onKeyDown?.(event);
        if (!event.defaultPrevented && expanded && event.key === 'Escape') {
          event.preventDefault();
          setExpanded(false);
        }
      }}
      className={cn('yd-embedded-app w-full rounded-xl border border-border bg-card text-card-foreground', className)}>
      {heading || statusText || isLoading ? (
        <header className="yd-embedded-app-header">
          <AppWindow size={17} aria-hidden="true" />
          {heading && <div className="yd-embedded-app-title">{heading}</div>}
          {(!error && (statusText || isLoading)) && <span className="yd-embedded-app-status" aria-live="polite">
            {isLoading && <LoaderCircle size={14} className="motion-safe:animate-spin" aria-hidden="true" />}
            {statusText ?? '正在加载…'}
          </span>}
          {controls}
        </header>
      ) : showFullscreen ? <div className="yd-embedded-app-header">{controls}</div> : null}
      <div className="yd-embedded-app-content" aria-busy={isLoading || undefined}>
        {children}
        {isLoading && children == null && (
          <div className="yd-embedded-app-placeholder" aria-hidden="true">
            <span /><span /><span />
          </div>
        )}
      </div>
      {error && <div role="alert" className="yd-embedded-app-error">
        <CircleAlert size={18} aria-hidden="true" />
        <div><strong>{statusText ?? '加载失败'}</strong><p>{error}</p></div>
      </div>}
      {fallback !== undefined && (
        <details open={error ? true : undefined} className="border-t border-border px-3 py-2 text-sm text-muted-foreground">
          <summary className="cursor-pointer">{fallbackLabel}</summary>
          <pre className="mt-2 max-h-40 overflow-auto whitespace-pre-wrap text-xs">{fallback}</pre>
        </details>
      )}
    </section>
  );
}

/** @deprecated Use EmbeddedCard. */
export const EmbeddedAppCard = EmbeddedCard;

/** @deprecated Use EmbeddedCardProps. */
export type EmbeddedAppCardProps = EmbeddedCardProps;
