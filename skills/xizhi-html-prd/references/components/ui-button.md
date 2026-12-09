# Button · 按钮

<!-- 由 bun scripts/generate-skill-component-reference.ts 生成。内容来源为 src/docs/components.ts。 -->

[返回组件索引](../components.md)

触发提交、取消或删除等操作。

**关键 API**　variant 默认 default，也可选 neutral、gradient、outline、secondary、ghost、destructive、destructiveSolid、link、cream 或 pill。size 默认 default，可选 xs、sm、lg、icon、icon-xs、icon-sm、icon-lg 或 pill。所有可用变体都有悬停反馈。可传入原生按钮的 disabled 和事件。neutral 是灰蓝实底。深色主题中，实底危险为深红底浅字，胶囊为深灰底浅字。提交中可组合 Spinner、aria-busy 和 disabled，沿用深色主题的禁用配色。

先在宿主加载 `@xizhidev/design/styles.css` 和所选主题。用已安装版本的导出与类型确认示例，并按业务接入数据、回调和运行时。

```tsx
import { Button } from '@xizhidev/design';

export function Example() {
  return <Button type="button">继续</Button>;
}
```

[Storybook · ui-button](http://localhost:6007/?path=/docs/ui-button--docs)
