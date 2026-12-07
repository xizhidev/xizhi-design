'use client';

import { useRef, useState, type ComponentProps } from 'react';
import { cn } from '../lib/cn.js';
import { Button } from './button.js';

type Point = { x: number; y: number };
type Drag = {
  id: number;
  start: Point;
  origin: Point;
  min: Point;
  max: Point;
  moved: boolean;
};

export type FloatButtonProps = Omit<ComponentProps<typeof Button>, 'size' | 'draggable'> & {
  draggable?: boolean;
  /** Use absolute positioning inside a positioned container. */
  position?: 'fixed' | 'absolute';
};

const dragThreshold = 5;

export function FloatButton({
  draggable = false, position = 'fixed', className, style, type = 'button',
  onPointerDown, onPointerMove, onPointerUp, onPointerCancel, onLostPointerCapture,
  onClick, ...props
}: FloatButtonProps) {
  const [offset, setOffset] = useState<Point>({ x: 0, y: 0 });
  const drag = useRef<Drag | null>(null);
  const suppressClick = useRef(false);

  return (
    <Button
      {...props}
      type={type}
      size="icon-lg"
      data-slot="float-button"
      className={cn(
        position === 'absolute' ? 'absolute' : 'fixed',
        'bottom-6 end-6 z-40 size-11 rounded-full shadow-lg transition-colors',
        draggable && 'touch-none cursor-grab active:cursor-grabbing',
        className,
      )}
      style={{ ...style, ...(draggable ? { translate: `${offset.x}px ${offset.y}px` } : {}) }}
      onPointerDown={(event) => {
        onPointerDown?.(event);
        if (!event.isPrimary || event.button !== 0) return;
        suppressClick.current = false;
        if (!draggable || event.defaultPrevented) return;

        const button = event.currentTarget;
        const viewport = button.ownerDocument.documentElement;
        const parent = position === 'absolute' ? button.offsetParent : null;
        const bounds = parent?.getBoundingClientRect();
        const rect = button.getBoundingClientRect();
        button.setPointerCapture(event.pointerId);
        drag.current = {
          id: event.pointerId,
          start: { x: event.clientX, y: event.clientY },
          origin: offset,
          min: { x: (bounds?.left ?? 0) - rect.left, y: (bounds?.top ?? 0) - rect.top },
          max: {
            x: (bounds?.right ?? viewport.clientWidth) - rect.right,
            y: (bounds?.bottom ?? viewport.clientHeight) - rect.bottom,
          },
          moved: false,
        };
      }}
      onPointerMove={(event) => {
        onPointerMove?.(event);
        const current = drag.current;
        if (!draggable || event.defaultPrevented || current?.id !== event.pointerId) return;
        const dx = event.clientX - current.start.x;
        const dy = event.clientY - current.start.y;
        if (!current.moved && Math.hypot(dx, dy) < dragThreshold) return;
        current.moved = true;

        setOffset({
          x: current.origin.x + Math.max(current.min.x, Math.min(current.max.x, dx)),
          y: current.origin.y + Math.max(current.min.y, Math.min(current.max.y, dy)),
        });
      }}
      onPointerUp={(event) => {
        if (drag.current?.id === event.pointerId) {
          suppressClick.current = drag.current.moved;
          drag.current = null;
        }
        onPointerUp?.(event);
      }}
      onPointerCancel={(event) => {
        if (drag.current?.id === event.pointerId) drag.current = null;
        onPointerCancel?.(event);
      }}
      onLostPointerCapture={(event) => {
        if (drag.current?.id === event.pointerId) drag.current = null;
        onLostPointerCapture?.(event);
      }}
      onClick={(event) => {
        if (event.detail > 0 && suppressClick.current) {
          suppressClick.current = false;
          event.preventDefault();
          event.stopPropagation();
          return;
        }
        onClick?.(event);
      }}
    />
  );
}
