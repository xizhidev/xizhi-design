# Slider · 滑块

<!-- 由 bun scripts/generate-skill-component-reference.ts 生成。内容来源为 src/docs/components.ts。 -->

[返回组件索引](../components.md)

选择一个数值或一个双滑块范围。

**关键 API**　ariaLabel 可以传字符串或按滑块索引返回标签。传入数组 value 或 defaultValue 可使用多个滑块。min、max 和 step 控制范围及步长。variant="stepped" 显示离散刻度；Slider.Captcha 复用拼图验证码滑块。

先在宿主加载 `@xizhidev/design/styles.css` 和所选主题。用已安装版本的导出与类型确认示例，并按业务接入数据、回调和运行时。

```tsx
import { Slider } from '@xizhidev/design';

export function Example() {
  return <Slider ariaLabel="粗细" min={1} max={5} defaultValue={3} />;
}
```

[Storybook · ui-slider](http://localhost:6007/?path=/docs/ui-slider--docs)
