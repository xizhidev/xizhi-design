'use client';

import { MessagePrimitive, ThreadPrimitive } from '@assistant-ui/react';
import { ArrowDown } from 'lucide-react';
import type { ComponentProps, ComponentType, ReactNode } from 'react';
import { Button } from '../components/button.js';
import { cn } from '../lib/cn.js';
import { Composer } from './composer.js';
import { MessageBranchPicker } from './message-branches.js';
import { DirectiveText } from "./directive-text.js";
import { MarkdownText } from './markdown-text.js';

function UserText({ text }: { text: string }) {
  return <DirectiveText text={text} />;
}

function UserMessage() {
  return (
    <MessagePrimitive.Root data-role="user" className="fade-in slide-in-from-bottom-1 animate-in flex flex-col items-end gap-1 px-2 duration-150 motion-reduce:animate-none">
      <div data-slot="thread-user-bubble" className="w-fit max-w-[85%] whitespace-pre-wrap rounded-2xl px-4 py-2"><MessagePrimitive.Parts components={{ Text: UserText }} /></div>
      <MessageBranchPicker />
    </MessagePrimitive.Root>
  );
}

function AssistantMessage() {
  return (
    <MessagePrimitive.Root data-role="assistant" className="fade-in slide-in-from-bottom-1 animate-in min-w-0 px-2 text-sm leading-relaxed duration-150 motion-reduce:animate-none">
      <MessagePrimitive.Parts components={{ Text: MarkdownText }} />
      <MessageBranchPicker />
    </MessagePrimitive.Root>
  );
}

export interface ThreadProps extends Omit<ComponentProps<'div'>, 'children'> {
  userMessage?: ComponentType;
  assistantMessage?: ComponentType;
  empty?: ReactNode;
  composer?: ReactNode;
  header?: ReactNode;
  beforeMessages?: ReactNode;
  afterMessages?: ReactNode;
  beforeComposer?: ReactNode;
  footer?: ReactNode;
  viewportProps?: Omit<ComponentProps<typeof ThreadPrimitive.Viewport>, 'children' | 'asChild' | 'render'>;
  contentClassName?: string;
  showScrollToBottom?: boolean;
  scrollToBottomLabel?: string;
}

/** 会话布局。消息和发送状态由宿主的 Assistant UI 运行时提供。 */
export function Thread({
  userMessage = UserMessage,
  assistantMessage = AssistantMessage,
  empty,
  composer = <Composer />,
  header,
  beforeMessages,
  afterMessages,
  beforeComposer,
  footer,
  viewportProps,
  contentClassName,
  showScrollToBottom = false,
  scrollToBottomLabel = '回到底部',
  className,
  ...props
}: ThreadProps) {
  const { className: viewportClassName, ...scrollProps } = viewportProps ?? {};
  const content = cn('mx-auto w-full max-w-[44rem] px-4', contentClassName);

  return (
    <ThreadPrimitive.Root className={cn('relative flex min-h-0 w-full flex-col bg-background', className)} {...props}>
      {header}
      <ThreadPrimitive.Viewport
        turnAnchor="top"
        {...scrollProps}
        className={cn('relative flex min-h-0 flex-1 flex-col overflow-auto', viewportClassName)}
      >
        <div className={cn('flex flex-col gap-4 pt-4', content)}>
          {beforeMessages}
          {empty && <ThreadPrimitive.Empty>{empty}</ThreadPrimitive.Empty>}
          <ThreadPrimitive.Messages components={{ UserMessage: userMessage, AssistantMessage: assistantMessage }} />
          {afterMessages}
        </div>
        {showScrollToBottom && (
          <div className="pointer-events-none sticky bottom-0 z-10 mt-auto flex h-0 shrink-0 justify-center">
            <ThreadPrimitive.ScrollToBottom
              render={<Button variant="secondary" size="icon-sm" />}
              aria-label={scrollToBottomLabel}
              className="pointer-events-auto -translate-y-[calc(100%+0.5rem)] rounded-full shadow-sm disabled:hidden"
            >
              <ArrowDown aria-hidden="true" />
            </ThreadPrimitive.ScrollToBottom>
          </div>
        )}
      </ThreadPrimitive.Viewport>
      <div className={cn('shrink-0 pt-3 pb-4', content)}>
        {beforeComposer}
        {composer}
        {footer}
      </div>
    </ThreadPrimitive.Root>
  );
}
