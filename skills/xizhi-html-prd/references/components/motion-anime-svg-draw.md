# AnimeSvgDraw · SVG 描边动效

<!-- 由 bun scripts/generate-skill-component-reference.ts 生成。内容来源为 src/docs/components.ts。 -->

[返回组件索引](../components.md)

使用 Anime.js 的 createDrawable 绘制或擦除 SVG 描边，可同时操作多条路径。

**关键 API**　svg 可直接传入已有的内联 SVG 元素。frames 中每项用空格分隔归一化起点和终点，duration 和 staggerMs 以毫秒为单位，loop 控制循环。target 仅在当前画布内查找图形。

先在宿主加载 `@xizhidev/design/styles.css` 和所选主题。用已安装版本的导出与类型确认示例，并按业务接入数据、回调和运行时。

```tsx
import { AnimeSvgDraw } from "@xizhidev/design";

export function Example() {
  return (
    <AnimeSvgDraw viewBox="0 0 100 60" frames={["0 0", "0 1", "1 1"]} staggerMs={100} loop>
      <path d="M10 40 L30 20 L50 40" fill="none" stroke="currentColor" />
      <line x1="60" y1="30" x2="90" y2="30" stroke="currentColor" />
    </AnimeSvgDraw>
  );
}
```

[Storybook · motion-anime-svg-draw](http://localhost:6007/?path=/docs/motion-anime-svg-draw--docs)
