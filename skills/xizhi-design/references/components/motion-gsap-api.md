# GsapApi · 动画接口案例

<!-- 由 bun scripts/generate-skill-component-reference.ts 生成。内容来源为 src/docs/components.ts。 -->

[返回组件索引](../components.md)

通过可播放的示例了解补间动画、时间轴、关键帧、循环及缓动。

**关键 API**　时长单位是秒。React 组件卸载时可用 context.revert() 清理。

先在宿主加载 `@xizhidev/design/styles.css` 和所选主题。用已安装版本的导出与类型确认示例，并按业务接入数据、回调和运行时。

```tsx
import { gsap } from "gsap";

gsap.to(".box", { x: 120, duration: 0.8 });
```

[Storybook · motion-gsap-api](http://localhost:6007/?path=/docs/motion-gsap-api--docs)
