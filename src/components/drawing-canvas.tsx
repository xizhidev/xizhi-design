'use client';

import { useEffect, useRef, useState, type PointerEvent } from 'react';
import { cn } from '../lib/cn.js';
import {
  commitDrawingCommand, createDrawingDocument, redoDrawing, renderDrawing, undoDrawing,
  type DrawingCommand, type DrawingPoint, type DrawingTool,
} from '../lib/drawing-canvas.js';
import { Button } from './button.js';
import { ColorPicker } from './color-picker.js';
import { Input } from './input.js';

export type DrawingCanvasProps = {
  className?: string;
  background?: string;
  onExport?: (image: Blob) => void;
};

const tools: ReadonlyArray<{ id: DrawingTool; label: string }> = [
  { id: 'pen', label: '画笔' }, { id: 'eraser', label: '橡皮' },
  { id: 'rectangle', label: '矩形' }, { id: 'ellipse', label: '椭圆' }, { id: 'text', label: '文字' },
];

export function DrawingCanvas({ className, background = '#ffffff', onExport }: DrawingCanvasProps) {
  const [document, setDocument] = useState(createDrawingDocument);
  const [draft, setDraft] = useState<DrawingCommand>();
  const [tool, setTool] = useState<DrawingTool>('pen');
  const [color, setColor] = useState('#2563eb');
  const [penSize, setPenSize] = useState(4);
  const [eraserSize, setEraserSize] = useState(20);
  const [text, setText] = useState('');
  const [fontSize, setFontSize] = useState(24);
  const canvas = useRef<HTMLCanvasElement>(null);
  const gesture = useRef<{ id: number; command: DrawingCommand } | null>(null);

  useEffect(() => {
    const element = canvas.current;
    const context = element?.getContext('2d');
    if (!element || !context) return;
    renderDrawing(context, draft ? { ...document, commands: [...document.commands, draft] } : document,
      { width: element.width, height: element.height, background });
  }, [background, document, draft]);

  function point(event: PointerEvent<HTMLCanvasElement>): DrawingPoint {
    const bounds = event.currentTarget.getBoundingClientRect();
    return { x: (event.clientX - bounds.left) / bounds.width, y: (event.clientY - bounds.top) / bounds.height };
  }

  function start(event: PointerEvent<HTMLCanvasElement>) {
    if (!event.isPrimary || event.button !== 0 || gesture.current) return;
    const start = point(event);
    if (tool === 'text') {
      if (text.trim()) setDocument((current) => commitDrawingCommand(current, { kind: 'text', text, color, fontSize, point: start }));
      return;
    }
    const command: DrawingCommand = tool === 'pen' || tool === 'eraser'
      ? { kind: 'stroke', tool, color, width: tool === 'pen' ? penSize : eraserSize, points: [start] }
      : { kind: 'shape', shape: tool, color, width: penSize, start, end: start };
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

  const erasing = tool === 'eraser';
  const sizing = tool !== 'text';

  return (
    <div data-slot="drawing-canvas" className={cn('grid min-w-0 gap-3 rounded-xl border border-border bg-card p-3 text-card-foreground', className)}>
      <div role="group" aria-label="绘图工具" className="flex flex-wrap gap-2">
        {tools.map(({ id, label }) => (
          <Button key={id} type="button" size="sm" aria-pressed={tool === id}
            variant={tool === id ? 'default' : 'outline'} onClick={() => setTool(id)}>{label}</Button>
        ))}
      </div>
      <div className="flex flex-wrap items-end gap-3">
        {!erasing && <ColorPicker label="绘图颜色" value={color} onValueChange={setColor} className="max-w-48" />}
        {tool === 'text' && <Input aria-label="要添加的文字" placeholder="输入文字后点击画布" className="max-w-48"
          value={text} onChange={(event) => setText(event.currentTarget.value)} />}
        <label className="grid gap-1 text-sm">
          {erasing ? '橡皮大小' : sizing ? '画笔大小' : '字号'}
          <span className="flex items-center gap-2">
            <input type="range" min={sizing ? 1 : 12} max={erasing ? 64 : sizing ? 32 : 72}
              value={erasing ? eraserSize : sizing ? penSize : fontSize}
              onChange={(event) => (erasing ? setEraserSize : sizing ? setPenSize : setFontSize)(event.currentTarget.valueAsNumber)}
              className="accent-primary" />
            <span>{erasing ? eraserSize : sizing ? penSize : fontSize} px</span>
          </span>
        </label>
      </div>
      <canvas ref={canvas} width={800} height={450} aria-label="绘图画布"
        className="block h-auto w-full touch-none cursor-crosshair rounded-md border border-border"
        onPointerDown={start} onPointerMove={(event) => move(event)} onPointerUp={(event) => move(event, true)}
        onPointerCancel={cancel} onLostPointerCapture={cancel} />
      <div className="flex flex-wrap gap-2">
        <Button type="button" variant="outline" size="sm" disabled={!document.commands.length || Boolean(draft)}
          onClick={() => setDocument(undoDrawing)}>撤销</Button>
        <Button type="button" variant="outline" size="sm" disabled={!document.redo.length || Boolean(draft)}
          onClick={() => setDocument(redoDrawing)}>重做</Button>
        <Button type="button" variant="outline" size="sm" disabled={!document.commands.length || Boolean(draft)}
          onClick={() => setDocument(createDrawingDocument())}>清空</Button>
        {onExport && <Button type="button" size="sm" disabled={!document.commands.length || Boolean(draft)}
          onClick={() => canvas.current?.toBlob((image) => { if (image) onExport(image); }, 'image/png')}>导出 PNG</Button>}
      </div>
    </div>
  );
}
