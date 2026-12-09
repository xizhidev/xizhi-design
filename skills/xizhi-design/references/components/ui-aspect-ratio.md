# AspectRatio · 固定宽高比

<!-- 由 bun scripts/generate-skill-component-reference.ts 生成。内容来源为 src/docs/components.ts。 -->

[返回组件索引](../components.md)

保持媒体或占位区域的宽高比。

**关键 API**　使用 ratio 指定宽度与高度的比值。

先在宿主加载 `@xizhidev/design/styles.css` 和所选主题。用已安装版本的导出与类型确认示例，并按业务接入数据、回调和运行时。

```tsx
import { AspectRatio } from "@xizhidev/design";

export function Example() {
  return (
    <div className="w-64"><AspectRatio ratio={16 / 9}><div className="grid h-full place-items-center rounded-md bg-muted">16:9</div></AspectRatio></div>
  );
}
```

[Storybook · ui-aspect-ratio](http://localhost:6007/?path=/docs/ui-aspect-ratio--docs)
