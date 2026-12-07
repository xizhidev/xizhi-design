'use client';

import { ComposerPrimitive, QueueItemPrimitive, useAuiState } from '@assistant-ui/react';
import { ArrowUp, X } from 'lucide-react';
import { cn } from './cn.js';
import { field, ghostButton, mono, paper } from './surfaces.js';

export { MessageQueue, type QueuedMessage } from './upstream/message-queue.js';

/** Reads the composer queue owned by the assistant-ui runtime. */
export function RuntimeMessageQueue({ running, className, runningLabel = 'running', queuedLabel, sendsLabel = 'sends when this finishes', removeLabel = 'Remove from queue' }: {
  running: string;
  className?: string;
  runningLabel?: string;
  queuedLabel?: (count: number) => string;
  sendsLabel?: string;
  removeLabel?: string;
}) {
  const queueLength = useAuiState(state => {
    const queue = (state.composer as { queue?: readonly unknown[] }).queue;
    return queue?.length ?? 0;
  });
  if (!running && queueLength === 0) return null;
  return <div data-slot="message-queue" className={cn('yw-message-queue', className)}>
    {running && <div className={cn(paper, 'yw-message-queue-running')}>
      <span className="yw-message-queue-dot" aria-hidden />
      <span className="yw-message-queue-text">{running}</span>
      <span className={cn(mono, 'yw-message-queue-meta')}>{runningLabel}</span>
    </div>}
    {queueLength > 0 && <div className="yw-message-queue-caption">
      <span className={mono}>{queuedLabel ? queuedLabel(queueLength) : `${queueLength} queued`}</span>
      <span className={mono}>{sendsLabel}</span>
    </div>}
    <ul className="yw-message-queue-list">
      <ComposerPrimitive.Queue>
        {({ queueItem }) => <li key={queueItem.id} className={cn(field, 'yw-message-queue-item')}>
          <span className="yw-message-queue-text"><QueueItemPrimitive.Text /></span>
          <ArrowUp size={12} aria-hidden />
          <QueueItemPrimitive.Remove aria-label={removeLabel} className={cn(ghostButton, 'size-6')}><X size={14} /></QueueItemPrimitive.Remove>
        </li>}
      </ComposerPrimitive.Queue>
    </ul>
  </div>;
}
