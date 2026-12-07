'use client';

import type { ComponentProps } from 'react';
import { BranchPickerPrimitive } from '@assistant-ui/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from './cn.js';
import { ghostButton, mono } from './surfaces.js';

export { MessageBranches, type MessageBranchesProps } from './upstream/message-branches.js';

export function MessageBranchPicker({ className, previousLabel = 'Show previous response', nextLabel = 'Show next response' }: { className?: string; previousLabel?: string; nextLabel?: string }) {
  return <BranchPickerPrimitive.Root hideWhenSingleBranch data-slot="message-branches" className={cn('yw-message-branches-stepper', className)}>
    <BranchPickerPrimitive.Previous aria-label={previousLabel} className={cn(ghostButton, 'size-6')}><ChevronLeft size={14} /></BranchPickerPrimitive.Previous>
    <span className={cn(mono, 'tabular-nums')}><BranchPickerPrimitive.Number /> / <BranchPickerPrimitive.Count /></span>
    <BranchPickerPrimitive.Next aria-label={nextLabel} className={cn(ghostButton, 'size-6')}><ChevronRight size={14} /></BranchPickerPrimitive.Next>
  </BranchPickerPrimitive.Root>;
}
