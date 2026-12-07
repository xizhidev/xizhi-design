import type { Meta, StoryObj } from '@storybook/react';
import { ResizablePanelGroup, ResizablePanel, ResizableHandle } from "../src/index.js";

function Example() {
  return (
    <ResizablePanelGroup className="h-44 w-full max-w-xl overflow-hidden rounded-lg border bg-card"><ResizablePanel><div className="h-full bg-muted p-5"><strong>项目列表</strong><p className="mt-2 text-sm text-muted-foreground">拖动中间分隔线调整宽度。</p></div></ResizablePanel><ResizableHandle withHandle /><ResizablePanel><div className="p-5"><strong>项目详情</strong><p className="mt-2 text-sm text-muted-foreground">也可以聚焦分隔线并使用方向键。</p></div></ResizablePanel></ResizablePanelGroup>
  );
}

export default {
  id: 'ui-resizable',
  title: '基础组件/ResizablePanelGroup',
  component: ResizablePanelGroup,
  tags: ['autodocs', '!dev'],
} satisfies Meta;

export const Default: StoryObj = { name: '默认', render: Example, parameters: { layout: 'padded' } };
