# BlockNote · 块编辑器

<!-- 由 bun scripts/generate-skill-component-reference.ts 生成。内容来源为 src/docs/components.ts。 -->

[返回组件索引](../components.md)

以块结构编辑和预览文档，提供分组编辑工具栏、文档查找、大纲、缩放与全屏。入口加载组件库样式和 @xizhidev/design/blocknote.css。

**关键 API**　在客户端渲染。initialContent 用于初始化，切换文档时用不同的 React key。onChange 返回完整的 BlockNote 文档块；存储与权限由应用处理。readOnly 默认关闭；theme 可选 light 或 dark，省略时跟随根元素深色模式。通过 uploadFile 接收本地图片、视频、音频和文件，并返回可访问的地址。交互预览使用临时本地地址，刷新后不会保留文件。窄容器里的工具栏操作会收进「菜单」。查找逐处高亮命中文字，并区分当前匹配。全屏时正文和大纲可独立滚动。通过 menuItems 添加菜单操作，onSelect 接收当前文档块和编辑器实例，宽屏、窄屏和只读模式均可使用。交互预览的「导出 Markdown」演示了调用 editor.blocksToMarkdownLossy 后下载文件。拖动块左侧的手柄可调整顺序，块操作按钮可打开删除和颜色等选项。

先在宿主加载 `@xizhidev/design/styles.css` 和所选主题。用已安装版本的导出与类型确认示例，并按业务接入数据、回调和运行时。

```tsx
import '@xizhidev/design/blocknote.css';
import { BlockNote } from '@xizhidev/design/blocknote';

export function Example() {
  return <BlockNote initialContent={[{ type: "paragraph", content: "开始编辑" }]} onChange={(blocks) => console.log(blocks)} />;
}
```

[Storybook · ui-blocknote](http://localhost:6007/?path=/docs/ui-blocknote--docs)
