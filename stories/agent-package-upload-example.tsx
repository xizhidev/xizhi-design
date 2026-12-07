import { useState } from 'react';
import { SquarePen } from 'lucide-react';
import {
  Button,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  Upload,
} from '../src/index.js';

export function AgentPackageUploadExample() {
  const [open, setOpen] = useState(false);
  const [files, setFiles] = useState<File[]>([]);
  const [submittedName, setSubmittedName] = useState('');

  return (
    <Dialog open={open} onOpenChange={(nextOpen) => {
      setOpen(nextOpen);
      if (!nextOpen) setFiles([]);
    }}>
      <DialogTrigger render={<Button variant="outline" />}>上传 Agent 安装包</DialogTrigger>
      {submittedName && <p role="status" className="mt-2 text-sm">已模拟提交「{submittedName}」</p>}
      <DialogContent
        size="wide"
        overlayClassName="bg-black/70"
        className="flex max-h-[calc(100dvh-2rem)] flex-col gap-0 overflow-hidden p-0 sm:max-w-3xl"
      >
        <DialogHeader className="shrink-0 gap-1 border-b border-border px-5 py-4 pr-12 sm:px-10 sm:pr-12">
          <DialogTitle className="flex items-center gap-2 text-lg">
            <SquarePen className="size-5" aria-hidden="true" /> 上传 Agent 安装包
          </DialogTitle>
          <DialogDescription>上传压缩包或专家 Markdown 文件。</DialogDescription>
        </DialogHeader>
        <form className="flex min-h-0 flex-col" onSubmit={(event) => {
          event.preventDefault();
          const file = files[0];
          if (!file) return;
          // 在业务中提交 file，上传成功后再关闭。
          setSubmittedName(file.name);
          setFiles([]);
          setOpen(false);
        }}>
          <div className="min-h-0 overflow-y-auto overscroll-contain px-5 py-5 sm:px-10 sm:py-7">
            <Upload
              accept=".zip,.agent,.md"
              files={files}
              onFilesChange={setFiles}
              label="选择 Agent 安装包"
              description="拖入 .zip / .agent 压缩包或单个 .md 文件，或点击选择"
              className="min-h-36 sm:min-h-52"
            />
            <div className="mt-5 space-y-1">
              <h3 className="font-semibold">要求</h3>
              <ul className="list-disc space-y-1 pl-4 text-sm text-muted-foreground">
                <li>压缩包内需包含带 name 与 description frontmatter 的 Markdown 文件。</li>
                <li>单个 .md 文件需在 frontmatter 中声明 name 和 description。</li>
                <li>.agent 文件按 ZIP 压缩包要求处理。</li>
              </ul>
            </div>
          </div>
          <DialogFooter align="center" className="mx-0 mb-0 shrink-0 bg-popover px-5 py-3">
            <DialogClose
              render={<Button type="button" size="sm" variant="outline" className="min-w-24" />}
            >
              取消
            </DialogClose>
            <Button
              type="submit"
              size="sm"
              variant="secondary"
              className="min-w-24"
              disabled={files.length === 0}
            >
              上传
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
