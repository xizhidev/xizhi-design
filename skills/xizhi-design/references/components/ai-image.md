# AiImage · 消息图片

<!-- 由 bun scripts/generate-skill-component-reference.ts 生成。内容来源为 src/docs/components.ts。 -->

[返回组件索引](../components.md)

展示消息图片并提供放大浏览。

**关键 API**　把 image 设为应用可访问的图片地址。

先在宿主加载 `@xizhidev/design/styles.css` 和所选主题。用已安装版本的导出与类型确认示例，并按业务接入数据、回调和运行时。

```tsx
import { Image } from "@xizhidev/design/ai-elements";

export function Example() {
  const image = new URL("https://example.com/image.png");
  return (
    <Image image={image.href} filename="上传入口插图.png" />
  );
}
```

[Storybook · ai-image](http://localhost:6007/?path=/docs/ai-image--docs)
