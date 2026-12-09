# Dialog · 对话框

<!-- 由 bun scripts/generate-skill-component-reference.ts 生成。内容来源为 src/docs/components.ts。 -->

[返回组件索引](../components.md)

在浮层中展示表单、详情或需要明确确认的危险操作。

**关键 API**　DialogTitle 和 DialogContent 的 children 支持 React 节点，标题保留可访问名称。DialogContent 的 size 可选 default、wide，wide 限制高度并默认让整个弹窗滚动。固定头尾时，将 DialogContent 和表单设为纵向 flex，只在正文设置 min-h-0 和 overflow-y-auto。overlayClassName 可覆盖遮罩样式。DialogFooter 和 Dialog.ConfirmFooter 的 align 可选 end（默认，宽屏右对齐）和 center（宽屏居中）；窄屏动作纵向排列。页脚可用 className 设置间距和背景，按钮可独立设置 size、variant 和 className。可撤销操作使用普通 Dialog。清空回收站等不可逆操作使用 Dialog.Confirm，示例使用小尺寸按钮及 destructiveSolid 强调确认动作。技能详情可在正文展示富文本，MCP 工具详情可组合 CodeBlock 与工具列表，手动配置可组合表单与 Upload，JSON 导入可组合 CodeEditor。

**组合结构**　Dialog
├─ DialogTrigger
└─ DialogContent
   ├─ DialogTitle / DialogDescription
   └─ DialogFooter / DialogClose

先在宿主加载 `@xizhidev/design/styles.css` 和所选主题。用已安装版本的导出与类型确认示例，并按业务接入数据、回调和运行时。

```tsx
import { Button, Dialog, DialogTrigger, DialogContent, DialogTitle, DialogDescription, DialogFooter, DialogClose } from '@xizhidev/design';

export function Example() {
  return (
    <Dialog>
      <DialogTrigger render={<Button />}>打开对话框</DialogTrigger>
      <DialogContent>
        <DialogTitle>确认操作</DialogTitle>
        <DialogDescription>请核对本次更改。</DialogDescription>
        <DialogFooter align="center" className="bg-background">
          <DialogClose render={<Button size="sm" variant="outline" className="min-w-24" />}>完成</DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
```

[Storybook · ui-dialog](http://localhost:6007/?path=/docs/ui-dialog--docs)
