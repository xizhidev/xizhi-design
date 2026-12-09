# VideoPlayer · 视频播放器

<!-- 由 bun scripts/generate-skill-component-reference.ts 生成。内容来源为 src/docs/components.ts。 -->

[返回组件索引](../components.md)

通过浏览器原生控件播放视频，支持进度、音量和全屏。

**关键 API**　可传入 src、poster 或通过 source 提供多格式资源。可使用 track 提供字幕。

先在宿主加载 `@xizhidev/design/styles.css` 和所选主题。用已安装版本的导出与类型确认示例，并按业务接入数据、回调和运行时。

```tsx
import { VideoPlayer } from "@xizhidev/design";

export function Example() {
  return <VideoPlayer src="/demo.mp4" aria-label="产品演示" />;
}
```

[Storybook · ui-video-player](http://localhost:6007/?path=/docs/ui-video-player--docs)
