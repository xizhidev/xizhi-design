# MotionReveal · 内容入场

<!-- 由 bun scripts/generate-skill-component-reference.ts 生成。内容来源为 src/docs/components.ts。 -->

[返回组件索引](../components.md)

让通知、面板和卡片在挂载时淡入或滑入。

**关键 API**　direction 选择上移、下移、左移、右移或纯淡入，distance 设置入场位移像素，transition 可覆盖默认弹簧配置。

先在宿主加载 `@xizhidev/design/styles.css` 和所选主题。用已安装版本的导出与类型确认示例，并按业务接入数据、回调和运行时。

```tsx
import { MotionReveal } from "@xizhidev/design";

export function Example() {
  return <MotionReveal distance={12}>项目摘要</MotionReveal>;
}
```

[Storybook · motion-reveal](http://localhost:6007/?path=/docs/motion-reveal--docs)
