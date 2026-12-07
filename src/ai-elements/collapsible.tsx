'use client';

import { createContext, useContext, type ComponentProps, type ReactNode } from 'react';

const CollapsibleContext = createContext<{ open: boolean; toggle: () => void } | null>(null);

export function CollapsibleRoot({ open = false, onOpenChange, className, children, ...props }: ComponentProps<'div'> & {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}) {
  return <CollapsibleContext.Provider value={{ open, toggle: () => onOpenChange?.(!open) }}>
    <div data-slot="collapsible" data-open={open ? '' : undefined} className={className} {...props}>{children}</div>
  </CollapsibleContext.Provider>;
}

export function CollapsibleTrigger({ className, children, ...props }: ComponentProps<'button'>) {
  const context = useContext(CollapsibleContext);
  return <button type="button" data-slot="collapsible-trigger" aria-expanded={context?.open ?? false} data-open={context?.open ? '' : undefined} className={className} onClick={() => context?.toggle()} {...props}>{children}</button>;
}

export function CollapsibleContent({ className, children, ...props }: ComponentProps<'div'> & { children?: ReactNode }) {
  const context = useContext(CollapsibleContext);
  return <div data-slot="collapsible-content" className={className} hidden={!context?.open} {...props}>{children}</div>;
}
