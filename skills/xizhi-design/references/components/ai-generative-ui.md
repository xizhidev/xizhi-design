# AiGenerativeUI · 生成式界面

<!-- 由 bun scripts/generate-skill-component-reference.ts 生成。内容来源为 src/docs/components.ts。 -->

[返回组件索引](../components.md)

把结构化消息逐步渲染为卡片。在案例收藏中可以打开餐厅订位、订单跟踪等独立示例，查看逐步生成的卡片及其 JSON。

**关键 API**　node 接收 Assistant UI 的组件树。Storybook 示例使用本地适配器，将 A2UI v0.9.1 的 createSurface 和 updateComponents 转成组件树，支持示例中的卡片、行、列和静态文本。卡片、下拉框、输入框和按钮使用当前主题的组件库样式。多行输入继续使用 Input 节点并设置 multiline。onAction 可处理卡片按钮和表单动作，提交值仍通过 $input 返回。DataVisualization 接收 variant 与 data，K 线使用 candles，字段为 label、open、high、low、close。

先在宿主加载 `@xizhidev/design/styles.css` 和所选主题。用已安装版本的导出与类型确认示例，并按业务接入数据、回调和运行时。

```tsx
import { GenerativeUI } from "@xizhidev/design/ai-elements";

const node = {
  _type: "Card",
  children: {
    _type: "Col",
    children: [
      { _type: "Header", text: "版本发布检查" },
      { _type: "Caption", value: "前端与接口回归通过。" },
    ],
  },
};

export function Example() {
  return <GenerativeUI node={node} />;
}
```

[Storybook · ai-generative-ui](http://localhost:6007/?path=/docs/ai-generative-ui--docs)
