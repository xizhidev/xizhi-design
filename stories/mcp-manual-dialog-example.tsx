import { useState } from 'react';
import { SquarePen } from 'lucide-react';
import {
  Button, Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter,
  DialogHeader, DialogTitle, DialogTrigger, Input, Label, Select, SelectContent,
  SelectItem, SelectTrigger, SelectValue, Textarea, Upload,
} from '../src/index.js';

export function McpManualDialogExample() {
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<'stdio' | 'streamable-http'>('stdio');
  const [icon, setIcon] = useState<File[]>([]);
  const [error, setError] = useState('');
  const [savedName, setSavedName] = useState('');

  return (
    <Dialog open={open} onOpenChange={(nextOpen) => {
      setOpen(nextOpen);
      if (!nextOpen) {
        setError('');
        setIcon([]);
        setMode('stdio');
      }
    }}>
      <DialogTrigger render={<Button variant="outline" />}>手动配置 MCP</DialogTrigger>
      {savedName && <p role="status" className="mt-2 text-sm">已模拟保存「{savedName}」的 MCP 配置。</p>}
      <DialogContent size="wide" className="flex flex-col gap-0 overflow-hidden p-0">
        <DialogHeader className="shrink-0 border-b border-border px-5 py-4 pr-12 sm:px-8 sm:pr-12">
          <DialogTitle className="flex items-center gap-2 text-lg">
            <SquarePen className="size-5" aria-hidden="true" /> 上传 MCP 服务器
          </DialogTitle>
          <DialogDescription>手动配置新的 MCP 服务连接。</DialogDescription>
        </DialogHeader>
        <form className="flex min-h-0 flex-col" onSubmit={(event) => {
          event.preventDefault();
          const fields = new FormData(event.currentTarget);
          const name = String(fields.get('name')).trim();
          const owner = String(fields.get('owner')).trim();
          const endpoint = String(fields.get('endpoint')).trim();
          if (!name || !owner || !endpoint) {
            setError('请填写名称、所有者和连接信息。');
            return;
          }
          if (!icon.length) {
            setError('请选择一张服务器图标。');
            return;
          }
          setSavedName(name);
          setError('');
          setIcon([]);
          setMode('stdio');
          setOpen(false);
        }}>
          <div className="min-h-0 overflow-y-auto overscroll-contain px-5 py-5 sm:px-8">
            <div className="grid gap-x-8 gap-y-4 sm:grid-cols-[minmax(0,1fr)_11rem]">
              <div className="grid content-start gap-4">
                <div className="grid gap-2">
                  <span className="text-sm font-medium">MCP 类型</span>
                  <Select<'stdio' | 'streamable-http'>
                    name="type"
                    items={[{ value: 'stdio', label: 'STDIO' }, { value: 'streamable-http', label: 'Streamable HTTP' }]}
                    value={mode}
                    onValueChange={(next) => { if (next) setMode(next); }}
                  >
                    <SelectTrigger aria-label="MCP 类型" className="w-full"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="stdio">STDIO</SelectItem>
                      <SelectItem value="streamable-http">Streamable HTTP</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <Label className="grid gap-2">MCP 名称<Input name="name" placeholder="my-mcp-server" required /></Label>
                <Label className="grid gap-2">所有者<Input name="owner" placeholder="输入开发者名字" required /></Label>
              </div>
              <div className="grid min-w-0 content-start gap-2">
                <p className="text-sm font-medium">图标（必填）</p>
                <Upload
                  label="选择服务器图标"
                  description="上传图片"
                  accept=".png,.jpg,.jpeg"
                  files={icon}
                  className="min-h-20 w-24 gap-1 p-2 [&_svg]:size-5"
                  onFilesChange={(files) => {
                    if (files.some((file) => file.size > 500 * 1024)) {
                      setError('服务器图标不能超过 500 KB。');
                      return;
                    }
                    setIcon(files);
                    setError('');
                  }}
                />
                <p className="text-xs leading-relaxed text-muted-foreground">
                  支持 PNG / JPG，建议 200 × 200，最大 500 KB。
                </p>
              </div>
              {mode === 'stdio' ? (
                <Label key="command" className="grid gap-2 sm:col-span-2">
                  命令
                  <Textarea name="endpoint" rows={3} placeholder="node /path/to/mcp-server.js" required />
                  <span className="text-xs text-muted-foreground">输入服务器的完整启动命令。</span>
                </Label>
              ) : (
                <Label key="url" className="grid gap-2 sm:col-span-2">
                  服务地址
                  <Input name="endpoint" type="url" placeholder="https://example.com/mcp" required />
                </Label>
              )}
            </div>
            {error && <p role="alert" className="mt-3 text-sm text-destructive">{error}</p>}
          </div>
          <DialogFooter align="center" className="mx-0 mb-0 shrink-0 bg-popover px-5 py-3">
            <DialogClose render={<Button type="button" size="sm" variant="outline" className="min-w-24" />}>取消</DialogClose>
            <Button type="submit" size="sm" variant="secondary" className="min-w-24">上传</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
