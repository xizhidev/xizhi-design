# Upload · 文件上传

<!-- 由 bun scripts/generate-skill-component-reference.ts 生成。内容来源为 src/docs/components.ts。 -->

[返回组件索引](../components.md)

通过点击或拖拽选择文件，展示当前选中的文件。

**关键 API**　accept 接受逗号分隔的扩展名或 MIME 类型，multiple 开启多选，disabled 禁用。files 由调用方管理，onFilesChange 在选择或移除时返回新的文件列表。组件会在选入时检查文件类型，服务端上传与内容校验由应用处理。

先在宿主加载 `@xizhidev/design/styles.css` 和所选主题。用已安装版本的导出与类型确认示例，并按业务接入数据、回调和运行时。

```tsx
import { useState } from 'react';
import { Upload } from '@xizhidev/design';

export function Example() {
  const [files, setFiles] = useState<File[]>([]);
  return (
    <Upload
      accept=".zip,.agent,.md"
      files={files}
      onFilesChange={setFiles}
      description="拖入安装包或 Markdown 文件，或点击选择"
    />
  );
}
```

[Storybook · ui-upload](http://localhost:6007/?path=/docs/ui-upload--docs)
