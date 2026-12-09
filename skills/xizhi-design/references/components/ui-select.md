# Select · 组合下拉选择

<!-- 由 bun scripts/generate-skill-component-reference.ts 生成。内容来源为 src/docs/components.ts。 -->

[返回组件索引](../components.md)

提供下拉选择、原生选择和可输入搜索的选项。

**关键 API**　默认入口用于普通下拉选择。使用 Select.Native 和 Select.Option 保留系统原生交互；使用 Select.Search 和搜索子组件筛选选项，使用 Select.Multi 配合 values 和 onValuesChange 管理多选。选择框可通过 SelectTrigger 的 variant 选择有边框或无边框。

先在宿主加载 `@xizhidev/design/styles.css` 和所选主题。用已安装版本的导出与类型确认示例，并按业务接入数据、回调和运行时。

```tsx
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@xizhidev/design';

export function Example() {
  return (
    <Select defaultValue="zh" items={[{ value: 'zh', label: '中文' }, { value: 'en', label: '英语' }]}>
      <SelectTrigger aria-label="语言"><SelectValue /></SelectTrigger>
      <SelectContent>
        <SelectItem value="zh">中文</SelectItem>
        <SelectItem value="en">英语</SelectItem>
      </SelectContent>
    </Select>
  );
}
```

[Storybook · ui-select](http://localhost:6007/?path=/docs/ui-select--docs)
