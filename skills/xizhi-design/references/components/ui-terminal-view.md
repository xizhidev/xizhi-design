# TerminalView · 终端视图

<!-- 由 bun scripts/generate-skill-component-reference.ts 生成。内容来源为 src/docs/components.ts。 -->

[返回组件索引](../components.md)

显示 ANSI 终端输出，将键盘输入和终端尺寸传给宿主。交互预览支持 help 和 clear，拖动右下角可试用尺寸更新。

**关键 API**　initialOutput 在挂载时回放，切换会话时使用新的 React key。subscribeOutput 注册输出监听并返回清理函数，建议保持回调引用稳定。onData 接收原始输入，onResize 接收 cols 和 rows。容器需要明确高度，active 为 false 时暂停交互和尺寸同步。可传 theme 覆盖终端主题令牌。

先在宿主加载 `@xizhidev/design/styles.css` 和所选主题。用已安装版本的导出与类型确认示例，并按业务接入数据、回调和运行时。

```tsx
import '@xizhidev/design/terminal.css';
import { TerminalView } from '@xizhidev/design/terminal';

export function Example() {
  return <div style={{ height: 240 }}><TerminalView aria-label="终端" initialOutput="Ready" /></div>;
}
```

[Storybook · ui-terminal-view](http://localhost:6007/?path=/docs/ui-terminal-view--docs)
