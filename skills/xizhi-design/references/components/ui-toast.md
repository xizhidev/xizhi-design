# Toast · 轻提示

<!-- 由 bun scripts/generate-skill-component-reference.ts 生成。内容来源为 src/docs/components.ts。 -->

[返回组件索引](../components.md)

反馈短暂的操作结果。

**关键 API**　挂载 Toast.Host，使用 Toast.notify.success、Toast.notify.error 等发送通知。需要自定义容器时可组合 Toast.CustomHost 与 Toast.custom。

先在宿主加载 `@xizhidev/design/styles.css` 和所选主题。用已安装版本的导出与类型确认示例，并按业务接入数据、回调和运行时。

```tsx
import { Button, Toast } from '@xizhidev/design';

export function Example() {
  return <><Toast.Host /><Button onClick={() => Toast.notify.success("设置已保存")}>保存</Button></>;
}
```

[Storybook · ui-toast](http://localhost:6007/?path=/docs/ui-toast--docs)
