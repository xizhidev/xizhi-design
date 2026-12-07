'use client';

import { ComposerPrimitive, useAuiState } from '@assistant-ui/react';
import type { ReactNode } from 'react';
import { ComposerBar, ComposerSend, ComposerToolbar } from './upstream/composer.js';

export interface ComposerProps {
  placeholder?: string;
  disabled?: boolean;
  running?: boolean;
  tools?: ReactNode;
  className?: string;
}

/** 由宿主的会话运行时管理草稿和消息发送。 */
export function Composer({ placeholder = '输入消息', disabled, running, tools, className }: ComposerProps) {
  const isRunning = useAuiState((state) => state.thread.isRunning);
  const idle = useAuiState((state) => !state.composer.text.trim() && state.composer.attachments.length === 0);

  return (
    <ComposerPrimitive.Root data-slot="composer" className="relative w-full">
      <ComposerBar className={className}>
        <ComposerPrimitive.Input data-slot="composer-input" aria-label={placeholder} placeholder={placeholder} disabled={disabled}
          className="max-h-40 min-h-10 w-full resize-none border-0 bg-transparent px-2 py-1 text-sm shadow-none outline-none" />
        <ComposerToolbar>
          {tools}
          <div className="ml-auto">
            {(running ?? isRunning)
              ? <ComposerPrimitive.Cancel asChild><ComposerSend streaming idle={false} aria-label="停止" /></ComposerPrimitive.Cancel>
              : <ComposerPrimitive.Send asChild><ComposerSend streaming={false} idle={idle} aria-label="发送" disabled={disabled} /></ComposerPrimitive.Send>}
          </div>
        </ComposerToolbar>
      </ComposerBar>
    </ComposerPrimitive.Root>
  );
}
