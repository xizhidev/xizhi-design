# AnimeCounter · 数字动效

<!-- 由 bun scripts/generate-skill-component-reference.ts 生成。内容来源为 src/docs/components.ts。 -->

[返回组件索引](../components.md)

使用 Anime.js 在两个数值之间平滑过渡。

**关键 API**　value 是目标值，from 是首帧值，duration 以毫秒为单位，format 可用于千分位、百分比、货币和小数。目标变化时从当前显示值继续。

先在宿主加载 `@xizhidev/design/styles.css` 和所选主题。用已安装版本的导出与类型确认示例，并按业务接入数据、回调和运行时。

```tsx
import { AnimeCounter } from "@xizhidev/design";

export function Example() {
  return <AnimeCounter value={1280} duration={800} />;
}
```

[Storybook · motion-anime-counter](http://localhost:6007/?path=/docs/motion-anime-counter--docs)
