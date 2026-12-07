import { useId, useRef, useState, type MouseEvent } from 'react';
import {
  Box, Crosshair, Diamond, ImagePlus, MapPin, Minus, MousePointer2, Palette, Route, Ruler, Sun,
  type LucideIcon,
} from 'lucide-react';
import { Button, Input, MapToolbar, Popover, PopoverContent, PopoverTrigger } from '../src/index.js';

const editingTools = [
  ['添加点', MapPin], ['添加线', Minus], ['添加面', Diamond], ['挂载卡片', ImagePlus],
  ['模型颜色编辑', Palette], ['模型隐藏/显示', Box], ['测量工具', Ruler],
  ['拾取点坐标', Crosshair], ['天气日照', Sun], ['路径漫游', Route],
] as const satisfies readonly (readonly [string, LucideIcon])[];

const panels = [
  { id: 'edit', label: '编辑' },
  { id: 'query', label: '查询' },
  { id: 'import', label: '导入', items: ['GeoJSON', 'Excel', 'CSV', 'GLB'] },
  { id: 'export', label: '导出', items: ['分享地图链接', '导出地图数据'] },
  { id: 'publish', label: '保存/发布', items: ['保存草稿', '发布地图'] },
] as const;
const landmarks = ['东方明珠', '上海中心', '外滩'];

export function CityToolbarExample({ disabled }: { disabled?: boolean }) {
  const panelId = useId();
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);
  const [selecting, setSelecting] = useState(false);
  const [activePanel, setActivePanel] = useState<(typeof panels)[number] | null>(null);
  const [panelOffset, setPanelOffset] = useState(0);
  const [lastAction, setLastAction] = useState('');
  const [editingTool, setEditingTool] = useState('拾取点坐标');
  const [query, setQuery] = useState('');
  const [catalogOpen, setCatalogOpen] = useState(false);

  function choose(label: string) {
    setLastAction(label);
    setCatalogOpen(false);
    setActivePanel(null);
  }

  function togglePanel(panel: (typeof panels)[number], event: MouseEvent<HTMLButtonElement>) {
    trigger.current = event.currentTarget;
    setPanelOffset(event.currentTarget.getBoundingClientRect().left - (root.current?.getBoundingClientRect().left ?? 0));
    setLastAction('');
    setCatalogOpen(false);
    setActivePanel(current => current === panel ? null : panel);
  }

  const results = landmarks.filter(name => name.includes(query.trim()));

  return (
    <div ref={root} className="relative max-w-full" onKeyDown={event => {
      if (event.key === 'Escape' && activePanel) {
        setActivePanel(null);
        trigger.current?.focus();
      }
    }}>
      <div className="flex min-w-0 items-center gap-2">
        <MapToolbar disabled={disabled} className="min-w-0 rounded-xl px-2" actions={[
          {
            id: 'select', label: '选择工具', icon: <MousePointer2 />, iconOnly: true,
            pressed: selecting, onClick: () => {
              setSelecting(value => !value);
              setActivePanel(null);
            },
          },
          ...panels.map(panel => ({
            id: panel.id,
            label: panel.label,
            expanded: activePanel === panel,
            showChevron: panel.id !== 'query',
            controls: activePanel === panel ? panelId : undefined,
            onClick: (event: MouseEvent<HTMLButtonElement>) => togglePanel(panel, event),
          })),
        ]} />
        <Popover open={catalogOpen} onOpenChange={open => {
          if (open) setActivePanel(null);
          setCatalogOpen(open);
        }}>
          <PopoverTrigger
            disabled={disabled}
            aria-label="TOP 地图目录"
            render={<Button className="size-12 shrink-0 rounded-full bg-[#6650ff] p-0 text-white" />}
          >TOP</PopoverTrigger>
          <PopoverContent side="top">
            <ul className="space-y-1">
              {['上海黄浦江', '社区地图', '低空物流'].map(name => (
                <li key={name}><Button variant="ghost" onClick={() => choose(name)}>{name}</Button></li>
              ))}
            </ul>
          </PopoverContent>
        </Popover>
      </div>
      {activePanel ? (
        <section
          id={panelId}
          aria-label={activePanel.label}
          className="absolute bottom-full mb-2 flex max-h-[min(calc(65vh-5rem),28rem)] w-44 max-w-full flex-col gap-1 overflow-auto rounded-xl border border-border bg-background p-2 shadow-md"
          style={{ left: `clamp(0px, ${panelOffset}px, calc(100% - 11rem))` }}
        >
          {activePanel.id === 'edit' && editingTools.map(([label, Icon]) => (
            <Button
              key={label}
              variant={editingTool === label ? 'secondary' : 'ghost'}
              aria-pressed={editingTool === label}
              className="h-9 justify-start gap-2 px-2"
              onClick={() => {
                setEditingTool(label);
                choose(label);
                trigger.current?.focus();
              }}
            ><Icon aria-hidden="true" />{label}</Button>
          ))}
          {activePanel.id === 'query' && (
            <>
              <Input autoFocus aria-label="搜索示例地标" placeholder="搜索地标" value={query} onChange={event => setQuery(event.target.value)} />
              {results.map(name => <Button key={name} variant="ghost" className="justify-start px-2" onClick={() => choose(name)}>{name}</Button>)}
              {!results.length && <p role="status" className="px-2 text-sm">没有匹配的地标</p>}
            </>
          )}
          {'items' in activePanel && activePanel.items.map(item => (
            <Button key={item} variant="ghost" className="justify-start px-2" onClick={() => choose(item)}>{item}</Button>
          ))}
        </section>
      ) : lastAction && <div role="status" className="absolute bottom-full start-0 mb-2 rounded-lg border border-border bg-background p-2 text-sm shadow-md">示例操作：{lastAction}</div>}
    </div>
  );
}
