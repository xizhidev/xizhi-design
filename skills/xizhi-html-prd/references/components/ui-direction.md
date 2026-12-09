# DirectionProvider · 文本方向

<!-- 由 bun scripts/generate-skill-component-reference.ts 生成。内容来源为 src/docs/components.ts。 -->

[返回组件索引](../components.md)

为组件树提供从左到右或从右到左的方向。

**关键 API**　为 DirectionProvider 和页面容器设置相同的 direction / dir。

先在宿主加载 `@xizhidev/design/styles.css` 和所选主题。用已安装版本的导出与类型确认示例，并按业务接入数据、回调和运行时。

```tsx
import { DirectionProvider, ButtonGroup, Button } from "@xizhidev/design";

export function Example() {
  return (
    <DirectionProvider direction="rtl"><div dir="rtl"><ButtonGroup><Button>第一个</Button><Button>第二个</Button></ButtonGroup></div></DirectionProvider>
  );
}
```

[Storybook · ui-direction](http://localhost:6007/?path=/docs/ui-direction--docs)
