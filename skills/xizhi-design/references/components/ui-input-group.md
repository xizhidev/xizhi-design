# InputGroup · 输入控件组

<!-- 由 bun scripts/generate-skill-component-reference.ts 生成。内容来源为 src/docs/components.ts。 -->

[返回组件索引](../components.md)

在输入框旁展示前缀、后缀或相关操作。

**关键 API**　使用 InputGroupInput 或 InputGroupTextarea 作为主控件。variant 可选 default 或 gradient，渐变适用于带图标的搜索框；悬停、按下、聚焦和错误状态通过外层边框反馈。

先在宿主加载 `@xizhidev/design/styles.css` 和所选主题。用已安装版本的导出与类型确认示例，并按业务接入数据、回调和运行时。

```tsx
import { InputGroup, InputGroupInput, InputGroupAddon } from "@xizhidev/design";

export function Example() {
  return (
    <InputGroup className="w-64"><InputGroupInput aria-label="域名" placeholder="工作区" /><InputGroupAddon align="inline-end">.example.com</InputGroupAddon></InputGroup>
  );
}
```

[Storybook · ui-input-group](http://localhost:6007/?path=/docs/ui-input-group--docs)
