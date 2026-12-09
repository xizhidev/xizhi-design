# AiDirectiveText · 指令文本

<!-- 由 bun scripts/generate-skill-component-reference.ts 生成。内容来源为 src/docs/components.ts。 -->

[返回组件索引](../components.md)

将消息中的提及、命令和引用显示为可点击的内联文本。

**关键 API**　text 接收带指令语法的原文，界面用图标和名称展示指令。点击或用键盘激活可打开详情。renderPopover 接收指令的 id、type 和 label，可返回自定义详情，省略时显示指令类型。

先在宿主加载 `@xizhidev/design/styles.css` 和所选主题。用已安装版本的导出与类型确认示例，并按业务接入数据、回调和运行时。

```tsx
import { DirectiveText } from "@xizhidev/design/ai-elements";

export function Example() {
  return (
    <DirectiveText text="请 @评审员 用 /总结 整理 #项目纪要。" />
  );
}
```

[Storybook · ai-directive-text](http://localhost:6007/?path=/docs/ai-directive-text--docs)
