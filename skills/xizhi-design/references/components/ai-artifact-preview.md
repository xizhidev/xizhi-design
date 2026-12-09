# AiArtifactPreview · 会话产物预览

<!-- 由 bun scripts/generate-skill-component-reference.ts 生成。内容来源为 src/docs/components.ts。 -->

[返回组件索引](../components.md)

在助手的回复中跟进文件生成，查看页面、工作表、交互地图或 HTML 源码，并下载原文件。

**关键 API**　status 支持 generating、preparing、ready 和 error。Word、PPT、PDF 可传入宿主生成的分页图片；只有 PDF 地址时提供打开入口。Excel 接收受限行列与格式化后的值，以只读工作表网格展示。支持拖选、Shift 加方向键扩展选区和 TSV 复制。HTML 可增量更新 source，并通过 previewHtml 提交完整的沙箱预览快照。地图接收同一平面坐标系的区域、路线和标记，支持拖动、缩放和全屏。revision 变化时重置当前页和视图。

先在宿主加载 `@xizhidev/design/styles.css` 和所选主题。用已安装版本的导出与类型确认示例，并按业务接入数据、回调和运行时。

```tsx
import { ArtifactPreview } from "@xizhidev/design/ai-elements";

export function Example() {
  return (
    <ArtifactPreview
      status="ready"
      artifact={{
        id: "report",
        revision: 1,
        name: "交付看板.html",
        kind: "html",
        source: "<h1>项目交付看板</h1>",
        downloadUrl: "/artifacts/report.html",
      }}
    />
  );
}
```

[Storybook · ai-artifact-preview](http://localhost:6007/?path=/docs/ai-artifact-preview--docs)
