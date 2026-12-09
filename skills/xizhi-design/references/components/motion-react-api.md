# MotionReactApi · 动画接口案例

<!-- 由 bun scripts/generate-skill-component-reference.ts 生成。内容来源为 src/docs/components.ts。 -->

[返回组件索引](../components.md)

通过交互示例了解布局动画、手势、拖拽排序、滚动联动、状态切换和 SVG 描边。

**关键 API**　组件和 Hook 从 motion/react 导入。常用场景中的每个预览都可展开源码。

先在宿主加载 `@xizhidev/design/styles.css` 和所选主题。用已安装版本的导出与类型确认示例，并按业务接入数据、回调和运行时。

```tsx
import { motion } from "motion/react";

export const Example = () => <motion.div animate={{ x: 100 }} />;
```

[Storybook · motion-react-api](http://localhost:6007/?path=/docs/motion-react-api--docs)
