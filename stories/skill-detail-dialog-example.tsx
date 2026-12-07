import { useState } from 'react';
import { Layers3 } from 'lucide-react';
import {
  Badge, Button, Dialog, DialogClose, DialogContent, DialogDescription,
  DialogFooter, DialogHeader, DialogTitle, DialogTrigger,
} from '../src/index.js';

export function SkillDetailDialogExample() {
  const [open, setOpen] = useState(false);
  const [trialStarted, setTrialStarted] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={<Button variant="outline" />}>查看技能详情</DialogTrigger>
      {trialStarted && <p role="status" className="mt-2 text-sm">已模拟打开技能试用。</p>}
      <DialogContent size="wide" className="flex flex-col gap-0 overflow-hidden p-0">
        <DialogHeader className="shrink-0 flex-row items-start gap-3 border-b border-border px-5 py-4 pr-12 sm:px-8 sm:pr-12">
          <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-200">
            <Layers3 aria-hidden="true" className="size-6" />
          </span>
          <div className="grid min-w-0 gap-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <DialogTitle>空间基因地块识别 Skill</DialogTitle>
              <Badge variant="subtle" className="bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200">已启用</Badge>
            </div>
            <DialogDescription>上传地块边界，识别建筑布局特征并生成空间分析成果。</DialogDescription>
            <p className="text-xs text-muted-foreground">地理分析团队 · 1,000 次使用 · 3 次收藏</p>
          </div>
        </DialogHeader>
        <div className="min-h-0 overflow-y-auto overscroll-contain px-5 py-6 text-sm leading-relaxed sm:px-8">
          <section className="space-y-2">
            <h3 className="text-base font-semibold">生成空间分析成果</h3>
            <p>使用 <code className="font-mono">/analyze-parcel</code> 并附上地块边界，即可生成布局特征分析。</p>
          </section>
          <section className="mt-6 space-y-2">
            <h3 className="text-base font-semibold">步骤</h3>
            <ol className="list-decimal space-y-3 pl-5">
              <li><strong>准备素材。</strong> 上传 GeoJSON 地块边界，说明坐标系和需要分析的范围。</li>
              <li><strong>选择分析维度。</strong> 可查看建筑覆盖、朝向分布和空间组织，再选择需要输出的图层与指标。</li>
              <li><strong>核对结果。</strong> 检查边界与底图是否对齐，并查看图例、数据来源和统计口径。</li>
            </ol>
          </section>
          <section className="mt-6 space-y-2">
            <h3 className="text-base font-semibold">典型场景</h3>
            <ul className="list-disc space-y-2 pl-5">
              <li>比较多个街区的建筑密度和布局。</li>
              <li>为规划汇报生成地块指标与空间分布图。</li>
            </ul>
          </section>
        </div>
        <DialogFooter align="center" className="mx-0 mb-0 shrink-0 bg-popover px-5 py-3">
          <DialogClose render={<Button size="sm" variant="outline" className="min-w-24" />}>取消</DialogClose>
          <Button size="sm" variant="secondary" className="min-w-24" onClick={() => {
            setTrialStarted(true);
            setOpen(false);
          }}>去试试</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
