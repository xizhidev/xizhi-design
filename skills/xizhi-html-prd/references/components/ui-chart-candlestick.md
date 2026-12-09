# CandlestickChart · K 线图

<!-- 由 bun scripts/generate-skill-component-reference.ts 生成。内容来源为 src/docs/components.ts。 -->

[返回组件索引](../components.md)

可直接在业务页面中使用的K 线图。

**关键 API**　data 接收 label、open、high、low、close；height 设置绘图区高度。

先在宿主加载 `@xizhidev/design/styles.css` 和所选主题。用已安装版本的导出与类型确认示例，并按业务接入数据、回调和运行时。

```tsx
import { CandlestickChart } from '@xizhidev/design';

export function Example() {
  return <CandlestickChart title="K 线图" data={[{ label: "周一", open: 18, high: 23, low: 16, close: 21 }, { label: "周二", open: 21, high: 24, low: 18, close: 19 }, { label: "周三", open: 19, high: 26, low: 18, close: 24 }]} />;
}
```

[Storybook · ui-chart-candlestick](http://localhost:6007/?path=/docs/ui-chart-candlestick--docs)
