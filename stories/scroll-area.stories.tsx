import type { Meta, StoryObj } from '@storybook/react';
import { ScrollArea } from '../src/components/scroll-area.js';

const meta = {
  id: 'ui-scrollarea', title: '基础组件/ScrollArea',
  component: ScrollArea,
  tags: ['autodocs', '!dev'],
  parameters: {
    docs: {
      description: {
        component: '为溢出的内容提供可定制滚动条。',
      },
    },
  },
} satisfies Meta<typeof ScrollArea>;

export default meta;
type Story = StoryObj<typeof meta>;

const lines = Array.from({ length: 24 }, (_, i) => `第 ${i + 1} 条 · 项目记录`);

export const Vertical: Story = {
  name: '纵向',
  parameters: { layout: 'padded' },
  render: () => (
    <ScrollArea className="h-48 w-full max-w-lg rounded-lg border border-border bg-card">
      <div className="space-y-2 px-4 py-3">
        {lines.map((line) => (
          <p key={line} className="text-sm text-foreground">
            {line}
          </p>
        ))}
      </div>
    </ScrollArea>
  ),
};

function MessagesExample() {
  return (
    <ScrollArea.MessageProvider defaultScrollPosition="start">
      <ScrollArea.Messages className="h-56 w-full max-w-lg rounded-lg border bg-card">
        <ScrollArea.MessageViewport aria-label="示例会话">
          <ScrollArea.MessageContent className="gap-3 px-4 py-3">
            {Array.from({ length: 16 }, (_, index) => (
              <ScrollArea.MessageItem key={index} messageId={String(index)}>
                <div className="w-fit rounded-md bg-muted px-3 py-2 text-sm">项目更新 · 第 {index + 1} 条</div>
              </ScrollArea.MessageItem>
            ))}
          </ScrollArea.MessageContent>
        </ScrollArea.MessageViewport>
        <ScrollArea.MessageButton aria-label="滚动到最新消息" />
      </ScrollArea.Messages>
    </ScrollArea.MessageProvider>
  );
}

export const Messages: StoryObj = { name: '消息滚动与回到底部', render: MessagesExample };
