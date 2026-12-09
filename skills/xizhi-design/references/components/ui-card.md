# Card · 卡片

<!-- 由 bun scripts/generate-skill-component-reference.ts 生成。内容来源为 src/docs/components.ts。 -->

[返回组件索引](../components.md)

展示技能、资料入口或其他成组的内容。

**关键 API**　variant 可选 outline、surface 和 highlight。保留简写标题，也可以用卡片头部、正文、底部插槽组合。各插槽可接受原生属性。

先在宿主加载 `@xizhidev/design/styles.css` 和所选主题。用已安装版本的导出与类型确认示例，并按业务接入数据、回调和运行时。

```tsx
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter, Badge } from '@xizhidev/design';

export function Example() {
  return (
    <Card variant="highlight">
      <CardHeader><CardTitle>地理分析技能</CardTitle></CardHeader>
      <CardContent><CardDescription>用自然语言完成图层编辑和空间运算。</CardDescription></CardContent>
      <CardFooter><Badge variant="subtle">空间分析</Badge></CardFooter>
    </Card>
  );
}
```

[Storybook · ui-card](http://localhost:6007/?path=/docs/ui-card--docs)
