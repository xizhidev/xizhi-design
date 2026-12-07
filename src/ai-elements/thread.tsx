'use client';

import { MessagePrimitive, ThreadPrimitive } from '@assistant-ui/react';
import type { ComponentProps, ComponentType, ReactNode } from 'react';
import { cn } from '../lib/cn.js';
import { Composer } from './composer.js';
import { MessageBranchPicker } from './message-branches.js';
import { MarkdownText } from './markdown-text.js';

function UserMessage() {
  return (
    <MessagePrimitive.Root data-role="user" className="fade-in slide-in-from-bottom-1 animate-in flex flex-col items-end gap-1 px-2 duration-150 motion-reduce:animate-none">
      <div data-slot="thread-user-bubble" className="w-fit max-w-[85%] whitespace-pre-wrap rounded-2xl px-4 py-2"><MessagePrimitive.Parts /></div>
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
}

/** 会话布局。消息和发送状态由宿主的 Assistant UI 运行时提供。 */
export function Thread({
  userMessage = UserMessage,
  assistantMessage = AssistantMessage,
  empty,
  composer = <Composer />,
  className,
  ...props
}: ThreadProps) {
  return (
    <ThreadPrimitive.Root className={cn('relative flex min-h-0 w-full flex-col bg-background', className)} {...props}>
      <ThreadPrimitive.Viewport turnAnchor="top" className="relative flex min-h-0 flex-1 flex-col overflow-auto">
        <div className="mx-auto flex w-full max-w-[44rem] flex-col gap-4 px-4 pt-4">
        {empty && <ThreadPrimitive.Empty>{empty}</ThreadPrimitive.Empty>}
        <ThreadPrimitive.Messages components={{ UserMessage: userMessage, AssistantMessage: assistantMessage }} />
        </div>
      </ThreadPrimitive.Viewport>
      <div className="mx-auto w-full max-w-[44rem] px-4 pt-3 pb-4">{composer}</div>
    </ThreadPrimitive.Root>
  );
}
