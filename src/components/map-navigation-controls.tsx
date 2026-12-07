import { Minus, Plus, RotateCw } from 'lucide-react';
import { cn } from '../lib/cn.js';
import { Button } from './button.js';

export type MapViewMode = '2d' | '3d';

export interface MapNavigationControlsProps {
  onZoomIn(): void;
  onZoomOut(): void;
  onRotate?(): void;
  viewMode?: MapViewMode;
  onViewModeChange?(mode: MapViewMode): void;
  disabled?: boolean;
  label?: string;
  className?: string;
}

export function MapNavigationControls({
  onZoomIn, onZoomOut, onRotate, viewMode, onViewModeChange, disabled, label = '地图视图', className,
}: MapNavigationControlsProps) {
  const nextMode = viewMode === '3d' ? '2d' : '3d';

  return (
    <div role="group" aria-label={label} className={cn('inline-flex flex-col items-center gap-1 rounded-lg border border-border bg-background p-1 shadow-sm', className)}>
      {viewMode && onViewModeChange && (
        <Button type="button" variant="ghost" size="icon" disabled={disabled} aria-label={`切换到 ${nextMode.toUpperCase()} 视图`} onClick={() => onViewModeChange(nextMode)}>
          {viewMode.toUpperCase()}
        </Button>
      )}
      {onRotate && (
        <Button type="button" variant="ghost" size="icon" disabled={disabled} aria-label="旋转地图" onClick={onRotate}>
          <RotateCw aria-hidden="true" />
        </Button>
      )}
      <Button type="button" variant="ghost" size="icon" disabled={disabled} aria-label="放大地图" onClick={onZoomIn}>
        <Plus aria-hidden="true" />
      </Button>
      <Button type="button" variant="ghost" size="icon" disabled={disabled} aria-label="缩小地图" onClick={onZoomOut}>
        <Minus aria-hidden="true" />
      </Button>
    </div>
  );
}
