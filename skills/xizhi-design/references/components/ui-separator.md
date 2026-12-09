# Separator · 分隔线

<!-- 由 bun scripts/generate-skill-component-reference.ts 生成。内容来源为 src/docs/components.ts。 -->

[返回组件索引](../components.md)

在相关内容组之间建立视觉边界。

**关键 API**　orientation 默认 horizontal，也可设为 vertical。

先在宿主加载 `@xizhidev/design/styles.css` 和所选主题。用已安装版本的导出与类型确认示例，并按业务接入数据、回调和运行时。

```tsx
import { Separator } from '@xizhidev/design';

export function Example() {
  return (
    <>
      <p>上方内容</p>
      <Separator />
      <p>下方内容</p>
    </>
  );
}
```

[Storybook · ui-separator](http://localhost:6007/?path=/docs/ui-separator--docs)
