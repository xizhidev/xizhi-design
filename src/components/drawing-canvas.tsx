'use client';

import { ArrowUpRight, Circle, Diamond, Download, Eraser, Heart, Minus, MousePointer2, Palette, Redo2, Shapes, Square, Star, Trash2, Triangle, Type, Undo2 } from 'lucide-react';
import { useEffect, useRef, useState, type PointerEvent } from 'react';
import { cn } from '../lib/cn.js';
import {
  commitDrawingCommand, createDrawingDocument, measureDrawingText, redoDrawing, renderDrawing, replaceDrawingCommand, undoDrawing, zoomDrawingCamera,
  type DrawingCamera, type DrawingCommand, type DrawingPoint, type DrawingShape, type DrawingTool,
} from '../lib/drawing-canvas.js';
import { Button } from './button.js';
import { ColorPicker } from './color-picker.js';
import { Popover, PopoverContent, PopoverTrigger } from './popover.js';

export type DrawingCanvasProps = {
  className?: string;
  background?: string;
  onExport?: (image: Blob) => void;
};

function FreehandIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 15c4-4.5 9-10 11-9 2.5 1.2-7.5 11-5 12 2 1 8-7 10-6 1.5.8-2.5 5.5-1 6.5.9.6 2.2-.4 3-1.5" />
    </svg>
  );
}

const shapes = [
  { id: 'line', label: '直线', Icon: Minus },
  { id: 'arrow', label: '箭头', Icon: ArrowUpRight },
  { id: 'rectangle', label: '矩形', Icon: Square },
  { id: 'ellipse', label: '椭圆', Icon: Circle },
  { id: 'triangle', label: '三角形', Icon: Triangle },
  { id: 'diamond', label: '菱形', Icon: Diamond },
  { id: 'star', label: '星形', Icon: Star },
  { id: 'heart', label: '心形', Icon: Heart },
] as const satisfies ReadonlyArray<{ id: DrawingShape; label: string; Icon: typeof Circle }>;

const tools = [
  { id: 'view', label: '选择与平移', Icon: MousePointer2 },
  { id: 'pen', label: '画笔', Icon: FreehandIcon },
  { id: 'text', label: '文字', Icon: Type },
] as const;

const colors = [
  ['灰色', '#6b7280'], ['红色', '#dc2626'], ['橙色', '#f97316'],
  ['黄色', '#f59e0b'], ['绿色', '#16a34a'], ['青色', '#0d9488'],
  ['蓝色', '#2563eb'], ['紫色', '#9333ea'], ['粉色', '#db2777'],
] as const;

const width = 800;
const height = 450;
const initialCamera = { x: 0, y: 0, zoom: 1 };
type TextCommand = Extract<DrawingCommand, { kind: 'text' }>;
type ViewGesture = { id: number; start: DrawingPoint; camera: DrawingCamera } & (
  { kind: 'pan' } | { kind: 'move' | 'resize'; index: number; original: TextCommand }
);

const toolButton = 'aria-pressed:bg-accent aria-pressed:text-accent-foreground';

export function DrawingCanvas({ className, background, onExport }: DrawingCanvasProps) {
  const [document, setDocument] = useState(createDrawingDocument);
  const [draft, setDraft] = useState<DrawingCommand>();
  const [camera, setCamera] = useState(initialCamera);
  const [selected, setSelected] = useState<number>();
  const [textPreview, setTextPreview] = useState<{ index: number; command: TextCommand }>();
  const viewGesture = useRef<ViewGesture | null>(null);
  const [panning, setPanning] = useState(false);
  const [tool, setTool] = useState<DrawingTool | 'view'>('pen');
  const [color, setColor] = useState<string>();
  const [penSize, setPenSize] = useState(4);
  const [eraserSize, setEraserSize] = useState(20);
  const [textPoint, setTextPoint] = useState<DrawingPoint>();
  const textEditor = useRef<HTMLTextAreaElement>(null);
  const [shapesOpen, setShapesOpen] = useState(false);
  const [fontSize, setFontSize] = useState(24);
  const canvas = useRef<HTMLCanvasElement>(null);
  const eraserCursor = useRef<HTMLSpanElement>(null);
  const gesture = useRef<{ id: number; command: DrawingCommand } | null>(null);

  const [surface, setSurface] = useState({ background: '#ffffff', ink: '#0d0d0d' });

  useEffect(() => {
    const element = canvas.current;
    if (!element) return;
    function updateSurface() {
      if (!element) return;
      const style = getComputedStyle(element);
      setSurface((current) => current.background === style.backgroundColor && current.ink === style.color
        ? current : { background: style.backgroundColor, ink: style.color });
    }
    updateSurface();
    const observer = new MutationObserver(updateSurface);
    for (let ancestor: HTMLElement | null = element; ancestor; ancestor = ancestor.parentElement) {
      observer.observe(ancestor, { attributes: true, attributeFilter: ['class', 'data-xizhi-theme', 'data-review-mode', 'style'] });
    }
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const element = canvas.current;
    const context = element?.getContext('2d');
    if (!element || !context) return;
    const commands = draft ? [...document.commands, draft] : document.commands;
    renderDrawing(context, {
      ...document,
      commands: commands.map((saved, index) => {
        const command = textPreview?.index === index ? textPreview.command : saved;
        return command.color === 'currentColor' ? { ...command, color: surface.ink } : command;
      }),
    }, { width, height, camera, background: background ?? surface.background });
  }, [background, camera, document, draft, surface, textPreview]);

  useEffect(() => {
    const element = canvas.current;
    if (!element) return;
    function wheel(event: WheelEvent) {
      if (!element || viewGesture.current || gesture.current) return;
      event.preventDefault();
      const bounds = element.getBoundingClientRect();
      const anchor = { x: (event.clientX - bounds.left) * width / bounds.width, y: (event.clientY - bounds.top) * height / bounds.height };
      const delta = event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? bounds.height : 1);
      setCamera((current) => zoomDrawingCamera(current, anchor, Math.exp(-Math.max(-500, Math.min(500, delta)) * 0.002)));
    }
    element.addEventListener('wheel', wheel, { passive: false });
    return () => element.removeEventListener('wheel', wheel);
  }, []);

  function screenPoint(event: PointerEvent<HTMLElement>): DrawingPoint {
    const bounds = canvas.current?.getBoundingClientRect() ?? event.currentTarget.getBoundingClientRect();
    return { x: (event.clientX - bounds.left) * width / bounds.width, y: (event.clientY - bounds.top) * height / bounds.height };
  }

  function point(event: PointerEvent<HTMLCanvasElement>): DrawingPoint {
    const screen = screenPoint(event);
    return { x: (screen.x - camera.x) / (width * camera.zoom), y: (screen.y - camera.y) / (height * camera.zoom) };
  }

  function boundsFor(command: TextCommand) {
    const context = canvas.current?.getContext('2d');
    if (!context) return null;
    const size = measureDrawingText(context, command.text, command.fontSize);
    return { x: command.point.x * width, y: command.point.y * height, ...size };
  }

  function beginViewGesture(event: PointerEvent<HTMLElement>, action: ViewGesture) {
    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    viewGesture.current = action;
    if (action.kind === 'pan') setPanning(true);
  }

  function moveView(event: PointerEvent<HTMLElement>, commit = false) {
    const active = viewGesture.current;
    if (!active || active.id !== event.pointerId) return;
    const current = screenPoint(event);
    const dx = current.x - active.start.x;
    const dy = current.y - active.start.y;
    if (active.kind === 'pan') {
      setCamera({ ...active.camera, x: active.camera.x + dx, y: active.camera.y + dy });
    } else {
      const { original, index } = active;
      const bounds = boundsFor(original);
      const ratio = Math.abs(dx) >= Math.abs(dy)
        ? dx / ((bounds?.width ?? original.fontSize) * active.camera.zoom)
        : dy / ((bounds?.height ?? original.fontSize) * active.camera.zoom);
      const command = active.kind === 'move'
        ? { ...original, point: { x: original.point.x + dx / (width * active.camera.zoom), y: original.point.y + dy / (height * active.camera.zoom) } }
        : { ...original, fontSize: Math.max(8, Math.min(240, original.fontSize * (1 + ratio))) };
      if (commit) {
        if (dx || dy) setDocument((current) => replaceDrawingCommand(current, index, command));
      } else setTextPreview({ index, command });
    }
    if (commit) finishView(event);
  }

  function finishView(event: PointerEvent<HTMLElement>) {
    if (viewGesture.current?.id !== event.pointerId) return;
    viewGesture.current = null;
    setPanning(false);
    setTextPreview(undefined);
  }

  useEffect(() => {
    if (textPoint) textEditor.current?.focus();
  }, [textPoint]);

  const ink = color ?? (background ? '#2563eb' : 'currentColor');

  function start(event: PointerEvent<HTMLCanvasElement>) {
    if (!event.isPrimary || (event.button !== 0 && event.button !== 1) || gesture.current || viewGesture.current) return;
    const start = point(event);
    if (tool === 'view' || event.button === 1) {
      const shared = { id: event.pointerId, start: screenPoint(event), camera };
      let index = event.button === 1 ? -1 : document.commands.length - 1;
      for (; index >= 0; index--) {
        const command = document.commands[index];
        if (command.kind !== 'text') continue;
        const bounds = boundsFor(command);
        if (bounds && start.x * width >= bounds.x && start.x * width <= bounds.x + bounds.width
          && start.y * height >= bounds.y && start.y * height <= bounds.y + bounds.height) break;
      }
      const original = document.commands[index];
      if (original?.kind === 'text') {
        setSelected(index);
        beginViewGesture(event, { ...shared, kind: 'move', index, original });
      } else {
        setSelected(undefined);
        beginViewGesture(event, { ...shared, kind: 'pan' });
      }
      return;
    }
    setSelected(undefined);
    if (tool === 'text') {
      event.preventDefault();
      if (textPoint) textEditor.current?.blur();
      else setTextPoint(start);
      return;
    }
    const command: DrawingCommand = tool === 'pen' || tool === 'eraser'
      ? { kind: 'stroke', tool, color: ink, width: tool === 'pen' ? penSize : eraserSize, points: [start] }
      : { kind: 'shape', shape: tool, color: ink, width: penSize, start, end: start };
    event.currentTarget.setPointerCapture(event.pointerId);
    gesture.current = { id: event.pointerId, command };
    setDraft(command);
  }

  function move(event: PointerEvent<HTMLCanvasElement>, commit = false) {
    const active = gesture.current;
    if (!active || active.id !== event.pointerId) return;
    const next = point(event);
    const previous = active.command;
    const command = previous.kind === 'stroke' ? { ...previous, points: [...previous.points, next] }
      : previous.kind === 'shape' ? { ...previous, end: next }
      : previous;
    active.command = command;
    if (commit) {
      gesture.current = null;
      setDraft(undefined);
      setDocument((current) => commitDrawingCommand(current, command));
    } else setDraft(command);
  }

  function cancel(event: PointerEvent<HTMLCanvasElement>) {
    if (gesture.current?.id !== event.pointerId) return;
    gesture.current = null;
    setDraft(undefined);
  }

  function showEraser(event: PointerEvent<HTMLCanvasElement>) {
    const indicator = eraserCursor.current;
    if (!indicator || event.pointerType === 'touch') return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const screen = screenPoint(event);
    const position = { x: screen.x / width, y: screen.y / height };
    const size = eraserSize * camera.zoom * bounds.width / width;
    indicator.style.width = `${size}px`;
    indicator.style.height = `${size}px`;
    indicator.style.left = `${position.x * 100}%`;
    indicator.style.top = `${position.y * 100}%`;
    indicator.hidden = position.x < 0 || position.x > 1 || position.y < 0 || position.y > 1;
  }

  const erasing = tool === 'eraser';
  const writing = tool === 'text';
  const viewing = tool === 'view';
  const selectedCommand = selected === undefined ? undefined : textPreview?.command ?? document.commands[selected];
  const selection = viewing && selectedCommand?.kind === 'text' ? boundsFor(selectedCommand) : null;
  const editLeft = textPoint ? (textPoint.x * width * camera.zoom + camera.x) / width * 100 : 0;
  const editTop = textPoint ? (textPoint.y * height * camera.zoom + camera.y) / height * 100 : 0;
  const size = erasing ? eraserSize : writing ? fontSize : penSize;
  const customColor = color && !colors.some(([, preset]) => preset === color) ? color : undefined;
  const sizeLabel = erasing ? '橡皮大小' : writing ? '字号' : '笔宽';

  return (
    <div data-slot="drawing-canvas" className={cn('grid min-w-0 overflow-hidden rounded-xl border border-border bg-card text-card-foreground', className)}>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border px-3 py-2">
        <div role="group" aria-label="绘图工具" className="flex flex-wrap items-center gap-1 rounded-xl bg-muted p-1">
          {tools.map(({ id, label, Icon }) => (
            <Button key={id} type="button" variant="ghost" size="icon" aria-label={label} title={label}
              className={toolButton} aria-pressed={tool === id} onClick={() => setTool(id)}>
              <Icon />
            </Button>
          ))}
          <Popover open={shapesOpen} onOpenChange={setShapesOpen}>
            <PopoverTrigger render={<Button type="button" variant="ghost" size="icon"
              aria-label="图形" title="图形" className={toolButton} aria-pressed={shapes.some(({ id }) => id === tool)} />}>
              <Shapes aria-hidden="true" />
            </PopoverTrigger>
            <PopoverContent align="start" className="grid w-fit grid-cols-4 gap-1 p-2" aria-label="选择图形">
              {shapes.map(({ id, label, Icon }) => (
                <Button key={id} type="button" variant="ghost" size="icon" aria-label={label} title={label}
                  aria-pressed={tool === id} className={toolButton} onClick={() => {
                    setTool(id);
                    setShapesOpen(false);
                  }}><Icon aria-hidden="true" /></Button>
              ))}
            </PopoverContent>
          </Popover>
          <Button type="button" variant="ghost" size="icon" aria-label="橡皮" title="橡皮"
            aria-pressed={erasing} className={toolButton} onClick={() => setTool('eraser')}><Eraser aria-hidden="true" /></Button>
        </div>
        <div role="group" aria-label="历史记录" className="flex items-center gap-1">
          <Button type="button" variant="ghost" size="icon" aria-label="撤销" title="撤销" disabled={!document.undo.length || Boolean(draft)}
            onClick={() => { setSelected(undefined); setDocument(undoDrawing); }}><Undo2 aria-hidden="true" /></Button>
          <Button type="button" variant="ghost" size="icon" aria-label="重做" title="重做" disabled={!document.redo.length || Boolean(draft)}
            onClick={() => { setSelected(undefined); setDocument(redoDrawing); }}><Redo2 aria-hidden="true" /></Button>
          <Button type="button" variant="ghost" size="icon" aria-label="清空画布" title="清空画布" disabled={!document.commands.length || Boolean(draft)}
            onClick={() => { setSelected(undefined); setDocument(createDrawingDocument()); }}><Trash2 aria-hidden="true" /></Button>
        </div>
      </div>
      <div className="relative overflow-hidden [container-type:inline-size]">
        <canvas ref={canvas} width={width} height={height} aria-label="绘图画布"
          className={cn('block h-auto w-full touch-none bg-background text-foreground',
            viewing ? panning ? 'cursor-grabbing' : 'cursor-grab' : writing ? 'cursor-text' : erasing ? 'cursor-none' : 'cursor-crosshair')}
          onPointerDown={start}
          onPointerMove={(event) => {
            if (erasing) showEraser(event);
            move(event);
            moveView(event);
          }}
          onPointerUp={(event) => { move(event, true); moveView(event, true); }}
          onPointerLeave={() => { if (eraserCursor.current) eraserCursor.current.hidden = true; }}
          onPointerCancel={(event) => { cancel(event); finishView(event); }}
          onLostPointerCapture={(event) => { cancel(event); finishView(event); }} />
        {selection && selected !== undefined && selectedCommand?.kind === 'text' && (
          <div className="pointer-events-none absolute border border-dashed border-blue-500"
            style={{
              left: `${(selection.x * camera.zoom + camera.x) / width * 100}%`,
              top: `${(selection.y * camera.zoom + camera.y) / height * 100}%`,
              width: `${selection.width * camera.zoom / width * 100}%`,
              height: `${selection.height * camera.zoom / height * 100}%`,
            }}>
            <button type="button" aria-label="调整文字大小"
              className="pointer-events-auto absolute -right-1.5 -bottom-1.5 size-3 touch-none cursor-nwse-resize rounded-sm border border-blue-500 bg-background"
              onPointerDown={(event) => {
                if (!event.isPrimary || event.button !== 0 || viewGesture.current) return;
                beginViewGesture(event, { kind: 'resize', id: event.pointerId, start: screenPoint(event), camera, index: selected, original: selectedCommand });
              }}
              onPointerMove={(event) => moveView(event)} onPointerUp={(event) => moveView(event, true)}
              onPointerCancel={finishView} onLostPointerCapture={finishView}
              onKeyDown={(event) => {
                if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown') return;
                event.preventDefault();
                const fontSize = Math.max(8, Math.min(240, selectedCommand.fontSize + (event.key === 'ArrowUp' ? 1 : -1)));
                setDocument((current) => replaceDrawingCommand(current, selected, { ...selectedCommand, fontSize }));
              }} />
          </div>
        )}
        {textPoint && (
          <textarea ref={textEditor} aria-label="画布文字" rows={1} wrap="off"
            className="absolute resize-none border border-dashed border-blue-500 bg-transparent font-sans outline-none"
            style={{
              left: `${editLeft}%`, top: `${editTop}%`,
              width: `max(3ch, min(30cqw, ${100 - editLeft}%))`, color: ink === 'currentColor' ? surface.ink : ink,
              fontSize: `${fontSize * camera.zoom / 8}cqw`, lineHeight: 1.2, fieldSizing: 'content',
            }}
            onBlur={(event) => {
              const text = event.currentTarget.value.trimEnd();
              if (text.trim()) setDocument((current) => commitDrawingCommand(current, {
                kind: 'text', text, color: ink, fontSize, point: textPoint,
              }));
              setTextPoint(undefined);
              setTool((current) => current === 'text' ? 'view' : current);
            }}
            onKeyDown={(event) => {
              if (event.nativeEvent.isComposing) return;
              if (event.key === 'Escape') {
                event.preventDefault();
                event.currentTarget.value = '';
                event.currentTarget.blur();
              } else if (event.key === 'Enter' && !event.shiftKey) {
                event.preventDefault();
                event.currentTarget.blur();
              }
            }} />
        )}
        {erasing && <span hidden ref={eraserCursor} aria-hidden="true"
          className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 rounded-full border border-white shadow-[0_0_0_1px_#000]" />}
      </div>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-border px-3 py-2">
        {!viewing && !erasing && (
          <div role="group" aria-label="绘图颜色" className="flex flex-wrap items-center gap-1">
            <Popover>
              <PopoverTrigger render={<Button type="button" variant="ghost" size="icon-sm" aria-label="自定义颜色" title="自定义颜色" />}>
                {customColor
                  ? <span aria-hidden="true" className="size-4 rounded-full border border-border" style={{ backgroundColor: customColor }} />
                  : <Palette aria-hidden="true" />}
              </PopoverTrigger>
              <PopoverContent side="top" className="w-fit">
                <ColorPicker label="自定义颜色" value={color ?? '#2563eb'} onValueChange={setColor} />
              </PopoverContent>
            </Popover>
            <button type="button" aria-label={background ? '默认蓝色' : '主题前景色'} title={background ? '默认蓝色' : '主题前景色'} aria-pressed={!color}
              style={background ? { backgroundColor: '#2563eb' } : undefined}
              className="m-1 size-5 rounded-full border border-border bg-foreground aria-pressed:ring-2 aria-pressed:ring-foreground aria-pressed:ring-offset-2 aria-pressed:ring-offset-card"
              onClick={() => setColor(undefined)} />
            {colors.map(([label, value]) => (
              <button key={value} type="button" aria-label={label} title={label} aria-pressed={color === value}
                className="m-1 size-5 rounded-full border border-black/15 hover:scale-110 aria-pressed:ring-2 aria-pressed:ring-foreground aria-pressed:ring-offset-2 aria-pressed:ring-offset-card"
                style={{ backgroundColor: value }} onClick={() => setColor(value)} />
            ))}
          </div>
        )}
        {!viewing && (
          <label className="flex items-center gap-2 text-xs text-muted-foreground">
            {sizeLabel}
            <input type="range" aria-label={sizeLabel} min={writing ? 12 : 1} max={erasing ? 64 : writing ? 72 : 32}
              value={size} onChange={(event) => (erasing ? setEraserSize : writing ? setFontSize : setPenSize)(event.currentTarget.valueAsNumber)}
              className="w-20 accent-primary" />
            <span className="w-9 text-right tabular-nums">{size} px</span>
          </label>
        )}
        <Button type="button" variant="ghost" size="sm" aria-label="重置画布视图"
          title="重置画布视图" onClick={() => setCamera(initialCamera)}>{Math.round(camera.zoom * 100)}%</Button>
        {onExport && <Button type="button" size="sm" className="ml-auto" disabled={!document.commands.length || Boolean(draft)}
          onClick={() => canvas.current?.toBlob((image) => { if (image) onExport(image); }, 'image/png')}>
          <Download aria-hidden="true" />导出 PNG
        </Button>}
      </div>
    </div>
  );
}
