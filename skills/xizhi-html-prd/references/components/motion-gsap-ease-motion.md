# GsapEaseMotion · 自定义缓动

<!-- 由 bun scripts/generate-skill-component-reference.ts 生成。内容来源为 src/docs/components.ts。 -->

[返回组件索引](../components.md)

使用 GSAP 的命名缓动控制位移节奏，可比较线性曲线和越界回弹。

**关键 API**　ease 接受已注册的名称或缓动函数。注册名称是全局的，建议使用应用专属前缀。distance 以像素为单位，duration 以秒为单位。

先在宿主加载 `@xizhidev/design/styles.css` 和所选主题。用已安装版本的导出与类型确认示例，并按业务接入数据、回调和运行时。

```tsx
import { gsap } from "gsap";
import { GsapEaseMotion } from "@xizhidev/design";

gsap.registerEase("my-app.linear", (progress) => progress);

export function Example() {
  return <GsapEaseMotion ease="my-app.linear" distance={100}>向右移动</GsapEaseMotion>;
}
```

[Storybook · motion-gsap-ease-motion](http://localhost:6007/?path=/docs/motion-gsap-ease-motion--docs)
