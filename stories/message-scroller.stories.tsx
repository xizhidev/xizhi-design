import type { Meta, StoryObj } from '@storybook/react';
import {
  MessageScroller, MessageScrollerButton, MessageScrollerContent,
  MessageScrollerItem, MessageScrollerProvider, MessageScrollerViewport,
} from '../src/components/message-scroller.js';

function Example() {
  return (
    <MessageScrollerProvider defaultScrollPosition="start">
      <MessageScroller className="h-56 w-full max-w-lg rounded-lg border bg-card">
        <MessageScrollerViewport aria-label="示例会话">
          <MessageScrollerContent className="gap-3 px-4 py-3">
            {Array.from({ length: 16 }, (_, index) => (
              <MessageScrollerItem key={index} messageId={String(index)}>
                <div className="w-fit rounded-md bg-muted px-3 py-2 text-sm">项目更新 · 第 {index + 1} 条</div>
              </MessageScrollerItem>
            ))}
          </MessageScrollerContent>
        </MessageScrollerViewport>
        <MessageScrollerButton aria-label="滚动到最新消息" />
      </MessageScroller>
    </MessageScrollerProvider>
  );
}

export default {
  id: 'ui-message-scroller',
  title: '基础组件/MessageScroller',
  component: MessageScroller,
  tags: ['autodocs', '!dev'],
} satisfies Meta;

export const Default: StoryObj = { name: '默认', render: Example, parameters: { layout: 'padded' } };
