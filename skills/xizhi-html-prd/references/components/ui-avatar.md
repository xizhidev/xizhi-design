# Avatar · 头像

<!-- 由 bun scripts/generate-skill-component-reference.ts 生成。内容来源为 src/docs/components.ts。 -->

[返回组件索引](../components.md)

展示用户图片和备用标识。

**关键 API**　AvatarImage 接受 src 和 alt。AvatarFallback 在图片不可用时展示，AvatarGroup 可组合多个头像。

先在宿主加载 `@xizhidev/design/styles.css` 和所选主题。用已安装版本的导出与类型确认示例，并按业务接入数据、回调和运行时。

```tsx
import { Avatar, AvatarFallback } from '@xizhidev/design';

export function Example() {
  return <Avatar><AvatarFallback>李</AvatarFallback></Avatar>;
}
```

[Storybook · ui-avatar](http://localhost:6007/?path=/docs/ui-avatar--docs)
