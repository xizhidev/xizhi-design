# Attachment · 附件

<!-- 由 bun scripts/generate-skill-component-reference.ts 生成。内容来源为 src/docs/components.ts。 -->

[返回组件索引](../components.md)

展示附件的名称、缩略图、预览入口和上传状态。

**关键 API**　由应用设置 state 和上传百分比。用 AttachmentMedia 显示文件图标或缩略图，用 AttachmentProgress 显示进度。可预览的附件用 AttachmentTrigger 和 DialogTrigger 组合，点击卡片任意位置即可打开预览。已有会话代码可通过 MessageAttachments 将已发送文件映射为同一套附件组件。

先在宿主加载 `@xizhidev/design/styles.css` 和所选主题。用已安装版本的导出与类型确认示例，并按业务接入数据、回调和运行时。

```tsx
import {
  Attachment, AttachmentContent, AttachmentDescription, AttachmentTitle,
  AttachmentTrigger, Dialog, DialogContent, DialogTitle, DialogTrigger,
} from "@xizhidev/design";

export function Example({ imageUrl }: { imageUrl: string }) {
  return (
    <Dialog>
      <Attachment>
        <AttachmentContent>
          <AttachmentTitle>封面.png</AttachmentTitle>
          <AttachmentDescription>图片 · 已上传</AttachmentDescription>
        </AttachmentContent>
        <DialogTrigger render={<AttachmentTrigger />} aria-label="预览封面.png" />
      </Attachment>
      <DialogContent>
        <DialogTitle>封面.png</DialogTitle>
        <img src={imageUrl} alt="附件封面" />
      </DialogContent>
    </Dialog>
  );
}
```

[Storybook · ui-attachment](http://localhost:6007/?path=/docs/ui-attachment--docs)
