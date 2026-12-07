'use client';

import type { ComponentProps } from 'react';
import { DaySeparator as DaySeparatorView, DaySeparatorLabel, type DaySeparatorLayout } from './upstream/day-separator.js';

export type DatedMessage = {
  id: string;
  day: string;
  time: string;
  role: 'user' | 'assistant';
  text: string;
};

export function DaySeparator({ day, messages, ...props }: Omit<ComponentProps<'div'>, 'children'> & DaySeparatorLayout & {
  day?: string;
  messages?: readonly DatedMessage[];
}) {
  if (messages) return <DaySeparatorView messages={messages} {...props} />;
  if (!day) return null;
  return <DaySeparatorLabel day={day} data-slot="day-separator" {...props} />;
}

export function messageDayLabel(message: { createdAt?: unknown; metadata?: { custom?: { createdAt?: unknown } } }, locale: 'zh' | 'en') {
  const raw = message.createdAt ?? message.metadata?.custom?.createdAt;
  const date = raw instanceof Date ? raw : typeof raw === 'string' || typeof raw === 'number' ? new Date(raw) : null;
  if (!date || Number.isNaN(date.getTime()) || date.getTime() <= 0) return '';
  return new Intl.DateTimeFormat(locale === 'zh' ? 'zh-CN' : 'en', { month: 'long', day: 'numeric', weekday: 'short' }).format(date);
}
