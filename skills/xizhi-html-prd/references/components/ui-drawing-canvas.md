# DrawingCanvas · 画图

<!-- 由 bun scripts/generate-skill-component-reference.ts 生成。内容来源为 src/docs/components.ts。 -->

[返回组件索引](../components.md)

在支持浅深主题的画布上手绘标注、绘制图形或添加文字。

**关键 API**　选择工具可拖动空白处平移，也可选中文字后拖动位置或用右下角把手调整大小。画布上滚轮以指针为中心缩放，点击缩放百分比重置视图。文字工具支持点击画布直接输入，Enter 或点击外部确认，Shift+Enter 换行，Esc 取消。结束输入后自动回到选择与平移。图形菜单包含直线、箭头、矩形、椭圆、三角形、菱形、星形和心形。画布内容可延伸至视口之外，PNG 导出当前视口，尺寸为 800×450。色板支持预设和自定义颜色，画笔与橡皮各自记忆大小。background 可指定画布背景，省略时跟随主题。onExport 接收 PNG Blob。

先在宿主加载 `@xizhidev/design/styles.css` 和所选主题。用已安装版本的导出与类型确认示例，并按业务接入数据、回调和运行时。

```tsx
import { DrawingCanvas } from "@xizhidev/design";

export function Example({ handleExport }: { handleExport: (image: Blob) => void }) {
  return <DrawingCanvas onExport={handleExport} />;
}
```

[Storybook · ui-drawing-canvas](http://localhost:6007/?path=/docs/ui-drawing-canvas--docs)
