# ResizablePanelGroup · 可调整面板

<!-- 由 bun scripts/generate-skill-component-reference.ts 生成。内容来源为 src/docs/components.ts。 -->

[返回组件索引](../components.md)

通过拖动或键盘调整相邻区域比例。

**关键 API**　使用 ResizablePanel 包装内容，在相邻区域之间内置 ResizableHandle。

先在宿主加载 `@xizhidev/design/styles.css` 和所选主题。用已安装版本的导出与类型确认示例，并按业务接入数据、回调和运行时。

```tsx
import { ResizablePanelGroup, ResizablePanel, ResizableHandle } from "@xizhidev/design";

export function Example() {
  return (
    <ResizablePanelGroup className="h-44 w-full max-w-xl overflow-hidden rounded-lg border bg-card"><ResizablePanel><div className="h-full bg-muted p-5"><strong>项目列表</strong><p className="mt-2 text-sm text-muted-foreground">拖动中间分隔线调整宽度。</p></div></ResizablePanel><ResizableHandle withHandle /><ResizablePanel><div className="p-5"><strong>项目详情</strong><p className="mt-2 text-sm text-muted-foreground">也可以聚焦分隔线并使用方向键。</p></div></ResizablePanel></ResizablePanelGroup>
  );
}
```

[Storybook · ui-resizable](http://localhost:6007/?path=/docs/ui-resizable--docs)
