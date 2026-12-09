# AnimeApi · 动画接口案例

<!-- 由 bun scripts/generate-skill-component-reference.ts 生成。内容来源为 src/docs/components.ts。 -->

[返回组件索引](../components.md)

通过可播放的示例了解时间轴、计时器、拖拽、交错、文字拆分和原生动画。

**关键 API**　每个案例使用对应的官方接口。重复播放时会清理之前的动画实例。

先在宿主加载 `@xizhidev/design/styles.css` 和所选主题。用已安装版本的导出与类型确认示例，并按业务接入数据、回调和运行时。

```tsx
import { animate } from "animejs";

animate(".box", { x: 120, duration: 800 });
```

[Storybook · motion-anime-api](http://localhost:6007/?path=/docs/motion-anime-api--docs)
