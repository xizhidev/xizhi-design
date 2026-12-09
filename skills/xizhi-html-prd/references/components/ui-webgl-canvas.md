# WebGLCanvas · WebGL 画布

<!-- 由 bun scripts/generate-skill-component-reference.ts 生成。内容来源为 src/docs/components.ts。 -->

[返回组件索引](../components.md)

管理 WebGL 上下文、画布尺寸与渲染循环。

**关键 API**　version 可选 1 或 2。createRenderer 返回 render 和可选的 dispose。animated 启用连续渲染。建议将 createRenderer 定义在组件外或保持引用稳定。

先在宿主加载 `@xizhidev/design/styles.css` 和所选主题。用已安装版本的导出与类型确认示例，并按业务接入数据、回调和运行时。

```tsx
import { WebGLCanvas, type WebGLCanvasProps } from "@xizhidev/design";

const createRenderer: WebGLCanvasProps["createRenderer"] = (gl) => ({
  render({ width, height }) {
    gl.viewport(0, 0, width, height);
    gl.clearColor(0.1, 0.15, 0.3, 1);
    gl.clear(gl.COLOR_BUFFER_BIT);
  },
});

export function Example() {
  return <WebGLCanvas createRenderer={createRenderer} aria-label="场景预览" />;
}
```

[Storybook · ui-webgl-canvas](http://localhost:6007/?path=/docs/ui-webgl-canvas--docs)
