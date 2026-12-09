# Progress · 进度条

<!-- 由 bun scripts/generate-skill-component-reference.ts 生成。内容来源为 src/docs/components.ts。 -->

[返回组件索引](../components.md)

展示可量化的任务进度。

**关键 API**　value 默认 0，max 默认 100。环形样式使用 Progress.Circular。通过 aria-label 为进度命名。

先在宿主加载 `@xizhidev/design/styles.css` 和所选主题。用已安装版本的导出与类型确认示例，并按业务接入数据、回调和运行时。

```tsx
import { Progress } from '@xizhidev/design';

export function Example() {
  return <Progress value={60} max={100} aria-label="上传进度" />;
}
```

[Storybook · ui-progress](http://localhost:6007/?path=/docs/ui-progress--docs)
