// Drawing commands and normalized geometry shared with the Work Desktop design.
export type DrawingTool = 'pen' | 'text' | 'rectangle' | 'ellipse' | 'eraser'

export interface DrawingPoint {
  x: number
  y: number
}

export type DrawingCommand =
  | {
      kind: 'stroke'
      tool: 'pen' | 'eraser'
      color: string
      width: number
      points: DrawingPoint[]
    }
  | {
      kind: 'shape'
      shape: 'rectangle' | 'ellipse'
      color: string
      width: number
      start: DrawingPoint
      end: DrawingPoint
    }
  | {
      kind: 'text'
      color: string
      fontSize: number
      point: DrawingPoint
      text: string
    }

export interface DrawingDocument {
  commands: DrawingCommand[]
  redo: DrawingCommand[]
}

export interface DrawingViewport {
  width: number
  height: number
  background: string
}

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value))

const normalizePoint = (point: DrawingPoint): DrawingPoint => ({
  x: clamp(point.x, 0, 1),
  y: clamp(point.y, 0, 1),
})

function normalizeCommand(command: DrawingCommand): DrawingCommand {
  switch (command.kind) {
    case 'stroke':
      return {
        ...command,
        width: clamp(command.width, 1, command.tool === 'eraser' ? 64 : 32),
        points: command.points.map(normalizePoint),
      }
    case 'shape':
      return {
        ...command,
        width: clamp(command.width, 1, 32),
        start: normalizePoint(command.start),
        end: normalizePoint(command.end),
      }
    case 'text':
      return {
        ...command,
        fontSize: clamp(command.fontSize, 12, 72),
        point: normalizePoint(command.point),
      }
  }
}

export function createDrawingDocument(): DrawingDocument {
  return { commands: [], redo: [] }
}

export function commitDrawingCommand(
  document: DrawingDocument,
  command: DrawingCommand,
): DrawingDocument {
  return {
    commands: [...document.commands, normalizeCommand(command)],
    redo: [],
  }
}

export function undoDrawing(document: DrawingDocument): DrawingDocument {
  const command = document.commands.at(-1)
  if (!command) return document
  return {
    commands: document.commands.slice(0, -1),
    redo: [command, ...document.redo],
  }
}

export function redoDrawing(document: DrawingDocument): DrawingDocument {
  const [command, ...redo] = document.redo
  if (!command) return document
  return {
    commands: [...document.commands, command],
    redo,
  }
}

function viewportPoint(point: DrawingPoint, viewport: DrawingViewport): DrawingPoint {
  return {
    x: point.x * viewport.width,
    y: point.y * viewport.height,
  }
}

function renderStroke(
  ctx: CanvasRenderingContext2D,
  command: Extract<DrawingCommand, { kind: 'stroke' }>,
  viewport: DrawingViewport,
) {
  const first = command.points[0]
  if (!first) return
  const start = viewportPoint(first, viewport)
  ctx.beginPath()
  ctx.moveTo(start.x, start.y)
  if (command.points.length === 1) ctx.lineTo(start.x, start.y)
  for (const point of command.points.slice(1)) {
    const next = viewportPoint(point, viewport)
    ctx.lineTo(next.x, next.y)
  }
  ctx.strokeStyle = command.tool === 'eraser' ? viewport.background : command.color
  ctx.lineWidth = command.width
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'
  ctx.stroke()
}

function renderShape(
  ctx: CanvasRenderingContext2D,
  command: Extract<DrawingCommand, { kind: 'shape' }>,
  viewport: DrawingViewport,
) {
  const start = viewportPoint(command.start, viewport)
  const end = viewportPoint(command.end, viewport)
  const left = Math.min(start.x, end.x)
  const top = Math.min(start.y, end.y)
  const width = Math.abs(end.x - start.x)
  const height = Math.abs(end.y - start.y)
  ctx.strokeStyle = command.color
  ctx.lineWidth = command.width
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'
  if (command.shape === 'rectangle') {
    ctx.strokeRect(left, top, width, height)
    return
  }
  ctx.beginPath()
  ctx.ellipse(left + width / 2, top + height / 2, width / 2, height / 2, 0, 0, Math.PI * 2)
  ctx.stroke()
}

export function renderDrawing(
  ctx: CanvasRenderingContext2D,
  document: DrawingDocument,
  viewport: DrawingViewport,
) {
  ctx.fillStyle = viewport.background
  ctx.fillRect(0, 0, viewport.width, viewport.height)
  for (const command of document.commands) {
    if (command.kind === 'stroke') {
      renderStroke(ctx, command, viewport)
      continue
    }
    if (command.kind === 'shape') {
      renderShape(ctx, command, viewport)
      continue
    }
    const point = viewportPoint(command.point, viewport)
    ctx.fillStyle = command.color
    ctx.font = `${command.fontSize}px sans-serif`
    ctx.textBaseline = 'top'
    ctx.fillText(command.text, point.x, point.y)
  }
}
