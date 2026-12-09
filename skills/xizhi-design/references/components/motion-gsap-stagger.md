# GsapStagger · 交错入场

<!-- 由 bun scripts/generate-skill-component-reference.ts 生成。内容来源为 src/docs/components.ts。 -->

[返回组件索引](../components.md)

使用 GSAP 让一组直接子元素依次入场。

**关键 API**　duration 和 stagger 以秒为单位，distance 设置位移像素，axis 选择横向或纵向，from 可从首项、居中项或末项开始。重新挂载可重播。

先在宿主加载 `@xizhidev/design/styles.css` 和所选主题。用已安装版本的导出与类型确认示例，并按业务接入数据、回调和运行时。

```tsx
import { GsapStagger } from "@xizhidev/design";

export function Example() {
  return <GsapStagger stagger={0.12}><div>第一项</div><div>第二项</div></GsapStagger>;
}
```

[Storybook · motion-gsap-stagger](http://localhost:6007/?path=/docs/motion-gsap-stagger--docs)
