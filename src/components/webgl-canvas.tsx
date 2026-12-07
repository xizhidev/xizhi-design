'use client';

import { useEffect, useRef, useState, type ComponentProps, type ReactNode } from 'react';
import { cn } from '../lib/cn.js';

export type WebGLFrame = {
  /** Time elapsed since the current context was initialized, in milliseconds. */
  time: number;
  width: number;
  height: number;
  pixelRatio: number;
};

export type WebGLRenderer = {
  render: (frame: WebGLFrame) => void;
  dispose?: () => void;
};

export type WebGLCanvasProps = Omit<ComponentProps<'canvas'>, 'ref' | 'children'> & {
  version?: 1 | 2;
  createRenderer: (gl: WebGLRenderingContext | WebGL2RenderingContext) => WebGLRenderer;
  contextAttributes?: WebGLContextAttributes;
  animated?: boolean;
  maxPixelRatio?: number;
  fallback?: ReactNode;
  onRenderError?: (error: unknown) => void;
};

export function WebGLCanvas({
  version = 2, createRenderer, contextAttributes, animated = false,
  maxPixelRatio = 2, fallback = '当前无法使用 WebGL。', onRenderError, className, ...props
}: WebGLCanvasProps) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [unavailable, setUnavailable] = useState(false);

  useEffect(() => {
    const element = canvas.current;
    if (!element) return;
    const view = element.ownerDocument.defaultView;
    if (!view) return;
    let renderer: WebGLRenderer | undefined;
    let observer: ResizeObserver | undefined;
    let request: number | undefined;
    let start = 0;

    function stop() {
      if (request !== undefined) view!.cancelAnimationFrame(request);
      request = undefined;
      observer?.disconnect();
      observer = undefined;
      const active = renderer;
      renderer = undefined;
      active?.dispose?.();
    }

    function fail(error: unknown) {
      setUnavailable(true);
      stop();
      onRenderError?.(error);
    }

    function frame(now: number) {
      if (!renderer) return;
      const pixelRatio = Math.max(1, Math.min(maxPixelRatio, view!.devicePixelRatio || 1));
      const width = Math.max(1, Math.round(element!.clientWidth * pixelRatio));
      const height = Math.max(1, Math.round(element!.clientHeight * pixelRatio));
      if (element!.width !== width) element!.width = width;
      if (element!.height !== height) element!.height = height;
      try {
        renderer.render({ time: now - start, width, height, pixelRatio });
        if (animated) request = view!.requestAnimationFrame(frame);
      } catch (error) {
        fail(error);
      }
    }

    function initialize() {
      try {
        const gl = version === 2 ? element!.getContext('webgl2', contextAttributes)
          : element!.getContext('webgl', contextAttributes);
        if (!gl) {
          fail(new Error(`WebGL ${version} 不可用。`));
          return;
        }
        renderer = createRenderer(gl);
        start = view!.performance.now();
        setUnavailable(false);
        frame(start);
        if (!animated && renderer) {
          observer = new ResizeObserver(() => frame(view!.performance.now()));
          observer.observe(element!);
        }
      } catch (error) {
        fail(error);
      }
    }

    function lost(event: Event) {
      event.preventDefault();
      stop();
      setUnavailable(true);
    }

    initialize();
    element.addEventListener('webglcontextlost', lost);
    element.addEventListener('webglcontextrestored', initialize);
    return () => {
      element.removeEventListener('webglcontextlost', lost);
      element.removeEventListener('webglcontextrestored', initialize);
      stop();
    };
  }, [version, createRenderer, contextAttributes, animated, maxPixelRatio, onRenderError]);

  return (
    <div className="relative min-w-0" data-slot="webgl-canvas">
      <canvas key={version} {...props} ref={canvas}
        className={cn('block aspect-video h-auto w-full', unavailable && 'invisible', className)} />
      {unavailable && <div role="status" className="absolute inset-0 grid place-items-center bg-muted p-4 text-center">{fallback}</div>}
    </div>
  );
}
