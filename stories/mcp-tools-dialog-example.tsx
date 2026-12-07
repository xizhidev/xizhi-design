import { useState } from 'react';
import { Copy, Map } from 'lucide-react';
import {
  Badge, Button, Dialog, DialogClose, DialogContent, DialogDescription,
  DialogFooter, DialogHeader, DialogTitle, DialogTrigger,
} from '../src/index.js';

const tools = [
  { id: 'list_layers', label: '查看图层列表' },
  { id: 'get_layer_info', label: '查看图层详情' },
  { id: 'buffer_features', label: '创建缓冲区' },
  { id: 'intersect_layers', label: '计算空间交集' },
  { id: 'export_map', label: '导出地图' },
];

const configPath = '~/.config/xizhi/mcp.json';

export function McpToolsDialogExample() {
  const [open, setOpen] = useState(false);
  const [enabled, setEnabled] = useState(['list_layers', 'buffer_features', 'intersect_layers']);
  const [copyState, setCopyState] = useState('');
  const [trialStarted, setTrialStarted] = useState(false);

  return (
    <Dialog open={open} onOpenChange={(nextOpen) => {
      setOpen(nextOpen);
      if (nextOpen) setCopyState('');
    }}>
      <DialogTrigger render={<Button variant="outline" />}>查看 MCP 工具详情</DialogTrigger>
      {trialStarted && <p role="status" className="mt-2 text-sm">已模拟试用，当前启用 {enabled.length} 个工具。</p>}
      <DialogContent size="wide" className="flex flex-col gap-0 overflow-hidden p-0">
        <DialogHeader className="shrink-0 flex-row items-start gap-3 border-b border-border px-5 py-4 pr-12 sm:px-8 sm:pr-12">
          <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-lime-100 text-lime-800 dark:bg-lime-950 dark:text-lime-200">
            <Map aria-hidden="true" className="size-6" />
          </span>
          <div className="grid min-w-0 gap-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <DialogTitle>QGIS MCP</DialogTitle>
              <Badge variant="subtle" className="bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200">已链接</Badge>
            </div>
            <DialogDescription>通过自然语言调用 GIS 工具，处理空间数据并生成地图成果。</DialogDescription>
          </div>
        </DialogHeader>
        <div className="min-h-0 space-y-4 overflow-y-auto overscroll-contain px-5 py-6 text-sm sm:px-8">
          <section className="space-y-2">
            <h3 className="font-semibold">启动命令</h3>
            <div className="overflow-x-auto rounded-md border border-input px-3 py-2">
              <code className="whitespace-nowrap text-muted-foreground">node /path/to/qgis-mcp/dist/index.js</code>
            </div>
          </section>
          <section className="space-y-2">
            <h3 className="font-semibold">配置文件</h3>
            <div className="flex items-center gap-2 rounded-md border border-input p-1 pl-3">
              <code className="min-w-0 flex-1 truncate text-muted-foreground">{configPath}</code>
              <Button size="icon-sm" variant="ghost" aria-label="复制配置文件路径" onClick={async () => {
                try {
                  await navigator.clipboard.writeText(configPath);
                  setCopyState('已复制配置文件路径。');
                } catch {
                  setCopyState('复制失败，可以手动选择路径复制。');
                }
              }}>
                <Copy aria-hidden="true" />
              </Button>
            </div>
            {copyState && <p role="status" className="text-xs text-muted-foreground">{copyState}</p>}
          </section>
          <section className="space-y-2">
            <h3 className="font-semibold">工具管理</h3>
            <p className="text-xs text-muted-foreground" aria-live="polite">{enabled.length}/{tools.length} 个工具启用</p>
            <div className="flex flex-wrap gap-1.5 rounded-md border border-input p-1.5">
              {tools.map(({ id, label }) => {
                const active = enabled.includes(id);
                return (
                  <Button
                    key={id}
                    size="sm"
                    variant={active ? 'secondary' : 'outline'}
                    aria-pressed={active}
                    className="h-auto flex-col items-start gap-0 px-2.5 py-1.5"
                    onClick={() => setEnabled((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id])}
                  >
                    <code>{id}</code><span>{label}</span>
                  </Button>
                );
              })}
            </div>
          </section>
          <section className="space-y-1">
            <h3 className="font-semibold">本地开发</h3>
            <p className="text-muted-foreground">在本地启动 MCP 服务后，可用 MCP Inspector 查看服务暴露的工具。</p>
          </section>
        </div>
        <DialogFooter align="center" className="mx-0 mb-0 shrink-0 bg-popover px-5 py-3">
          <DialogClose render={<Button size="sm" variant="outline" className="min-w-24" />}>取消</DialogClose>
          <Button size="sm" variant="secondary" className="min-w-24" disabled={enabled.length === 0} onClick={() => {
            setTrialStarted(true);
            setOpen(false);
          }}>去试试</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
