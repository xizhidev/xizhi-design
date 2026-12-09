# Textarea · 多行文本框

<!-- 由 bun scripts/generate-skill-component-reference.ts 生成。内容来源为 src/docs/components.ts。 -->

[返回组件索引](../components.md)

编辑可换行的文本。

**关键 API**　接受原生 textarea 属性，例如 rows、value、onChange。

先在宿主加载 `@xizhidev/design/styles.css` 和所选主题。用已安装版本的导出与类型确认示例，并按业务接入数据、回调和运行时。

```tsx
import { Textarea } from '@xizhidev/design';

export function Example() {
  return <Textarea aria-label="描述" rows={4} />;
}
```

[Storybook · ui-textarea](http://localhost:6007/?path=/docs/ui-textarea--docs)
