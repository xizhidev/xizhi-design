# CodeEditor · 语法高亮编辑器

<!-- 由 bun scripts/generate-skill-component-reference.ts 生成。内容来源为 src/docs/components.ts。 -->

[返回组件索引](../components.md)

基于 Monaco 的代码编辑器，支持行号、语法高亮、折叠和查找。

**关键 API**　通过 value 和 onValueChange 管理内容。language 支持 json、yaml、javascript、typescript、python、bash 和 text，默认 text。使用 aria-label 命名编辑区。rows 控制初始高度，支持 readOnly、disabled 和 aria-invalid。JSON、JavaScript 和 TypeScript 提供 Monaco 语言服务。其他内置语言支持语法高亮。

先在宿主加载 `@xizhidev/design/styles.css` 和所选主题。用已安装版本的导出与类型确认示例，并按业务接入数据、回调和运行时。

```tsx
import { useState } from 'react';
import { CodeEditor } from '@xizhidev/design';

export function Example() {
  const [value, setValue] = useState('{ "enabled": true }');
  return (
    <CodeEditor
      aria-label="JSON 配置"
      language="json"
      value={value}
      onValueChange={setValue}
    />
  );
}
```

[Storybook · ui-code-editor](http://localhost:6007/?path=/docs/ui-code-editor--docs)
