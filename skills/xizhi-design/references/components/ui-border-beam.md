# BorderBeam · 流光边框

<!-- 由 bun scripts/generate-skill-component-reference.ts 生成。内容来源为 src/docs/components.ts。 -->

[返回组件索引](../components.md)

为卡片或重点操作添加沿边框循环移动的装饰高亮。

**关键 API**　通过 color、duration、size 和 borderWidth 调整颜色、周期、流光长度百分比和线宽。trigger 可选 always 或 hover，悬停模式也支持键盘焦点。

先在宿主加载 `@xizhidev/design/styles.css` 和所选主题。用已安装版本的导出与类型确认示例，并按业务接入数据、回调和运行时。

```tsx
import { BorderBeam } from "@xizhidev/design";

export function Example() {
  return <BorderBeam trigger="hover" className="rounded-xl border p-4">项目摘要</BorderBeam>;
}
```

[Storybook · ui-border-beam](http://localhost:6007/?path=/docs/ui-border-beam--docs)
