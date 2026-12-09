# Carousel · 轮播

<!-- 由 bun scripts/generate-skill-component-reference.ts 生成。内容来源为 src/docs/components.ts。 -->

[返回组件索引](../components.md)

浏览一组同类内容。

**关键 API**　CarouselContent 管理滑动区域。CarouselPrevious 和 CarouselNext 提供导航。

先在宿主加载 `@xizhidev/design/styles.css` 和所选主题。用已安装版本的导出与类型确认示例，并按业务接入数据、回调和运行时。

```tsx
import { Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext } from "@xizhidev/design";

export function Example() {
  return (
    <Carousel className="w-52"><CarouselContent>{[1, 2, 3].map((number) => <CarouselItem key={number}><div className="rounded-md bg-muted p-8 text-center">示例 {number}</div></CarouselItem>)}</CarouselContent><CarouselPrevious /><CarouselNext /></Carousel>
  );
}
```

[Storybook · ui-carousel](http://localhost:6007/?path=/docs/ui-carousel--docs)
