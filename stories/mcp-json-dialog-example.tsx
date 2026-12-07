import { useState } from 'react';
import { SquarePen } from 'lucide-react';

import {
  Button,
  CodeEditor,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '../src/index.js';

const initialConfig = JSON.stringify({
  mcpServers: {
    'example-mcp': {
      type: 'streamable-http',
      url: 'https://example.com/mcp',
    },
  },
}, null, 2);

export function McpJsonDialogExample() {
  const [open, setOpen] = useState(false);
  const [config, setConfig] = useState(initialConfig);
  const [error, setError] = useState('');
  const [saved, setSaved] = useState(false);

  return (
    <Dialog open={open} onOpenChange={(nextOpen) => {
      setOpen(nextOpen);
      if (nextOpen) setError('');
    }}>
      <DialogTrigger render={<Button variant="outline" />}>导入 MCP JSON 配置</DialogTrigger>
      {saved && <p className="mt-2 text-sm" role="status">已通过 JSON 语法校验。</p>}
      <DialogContent size="wide" className="flex flex-col gap-0 overflow-hidden p-0">
        <DialogHeader className="shrink-0 border-b border-border px-5 py-4 pr-12 sm:px-8 sm:pr-12">
          <DialogTitle className="flex items-center gap-2 text-lg">
            <SquarePen aria-hidden="true" className="size-5" /> 导入 MCP JSON 配置
          </DialogTitle>
          <DialogDescription>粘贴或编辑 JSON，保存前检查语法。</DialogDescription>
        </DialogHeader>
        <form className="flex min-h-0 flex-col" onSubmit={(event) => {
          event.preventDefault();
          try {
            JSON.parse(config);
          } catch {
            setSaved(false);
            setError('JSON 格式有误，请检查引号、逗号和括号。');
            return;
          }
          setSaved(true);
          setOpen(false);
        }}>
          <div className="min-h-0 overflow-y-auto overscroll-contain px-5 py-5 sm:px-8">
            <CodeEditor
              aria-label="MCP JSON 配置"
              aria-invalid={Boolean(error)}
              aria-describedby={error ? 'mcp-json-error' : undefined}
              language="json"
              rows={13}
              value={config}
              onValueChange={(value) => {
                setConfig(value);
                setError('');
              }}
            />
            {error && <p id="mcp-json-error" role="alert" className="mt-2 text-sm text-destructive">{error}</p>}
          </div>
          <DialogFooter align="center" className="mx-0 mb-0 shrink-0 bg-popover px-5 py-3">
            <DialogClose render={<Button type="button" size="sm" variant="outline" className="min-w-24" />}>
              取消
            </DialogClose>
            <Button type="submit" size="sm" variant="secondary" className="min-w-24">
              校验并保存
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
