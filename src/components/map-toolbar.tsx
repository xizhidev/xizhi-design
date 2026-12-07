import { ChevronDown } from 'lucide-react';
import type { MouseEvent, ReactNode } from 'react';
import { cn } from '../lib/cn.js';
import { Button } from './button.js';

export interface MapToolbarAction {
  id: string;
  label: string;
  icon?: ReactNode;
  iconOnly?: boolean;
  pressed?: boolean;
  expanded?: boolean;
  controls?: string;
  /** Show a chevron for a disclosure action. Defaults to true when expanded is provided. */
  showChevron?: boolean;
  disabled?: boolean;
  onClick(event: MouseEvent<HTMLButtonElement>): void;
}

export interface MapToolbarProps {
  actions: readonly MapToolbarAction[];
  label?: string;
  disabled?: boolean;
  className?: string;
}

export function MapToolbar({ actions, label = '地图工具', disabled, className }: MapToolbarProps) {
  return (
    <div role="group" aria-label={label} className={cn('inline-flex items-center overflow-x-auto gap-1 rounded-lg border border-border bg-background p-1 shadow-sm', className)}>
      {actions.map(action => (
        <Button
          key={action.id}
          type="button"
          variant={action.pressed || action.expanded ? 'secondary' : 'ghost'}
          size={action.iconOnly ? 'icon' : 'sm'}
          className="h-9 gap-2"
          aria-label={action.iconOnly ? action.label : undefined}
          aria-pressed={action.pressed}
          aria-expanded={action.expanded}
          aria-controls={action.controls}
          title={action.iconOnly ? action.label : undefined}
          disabled={disabled || action.disabled}
          onClick={action.onClick}
        >
          {action.icon != null && <span aria-hidden="true">{action.icon}</span>}
          {!action.iconOnly && action.label}
          {(action.showChevron ?? action.expanded !== undefined) && !action.iconOnly && <ChevronDown aria-hidden="true" />}
        </Button>
      ))}
    </div>
  );
}
