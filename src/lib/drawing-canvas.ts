// Drawing commands and normalized geometry shared with the Work Desktop design.
export type DrawingShape = 'line' | 'arrow' | 'rectangle' | 'ellipse' | 'triangle' | 'diamond' | 'star' | 'heart'
export type DrawingTool = 'pen' | 'text' | 'eraser' | DrawingShape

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
      shape: DrawingShape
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
  undo: DrawingCommand[][]
  redo: DrawingCommand[][]
}

export interface DrawingViewport {
  width: number
  height: number
  background: string
  camera?: DrawingCamera
}

export interface DrawingCamera extends DrawingPoint {
  zoom: number
}

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value))

export function createDrawingDocument(): DrawingDocument {
  return { commands: [], undo: [], redo: [] }
}

function applyDrawingEdit(document: DrawingDocument, commands: DrawingCommand[]): DrawingDocument {
  return { commands, undo: [...document.undo, document.commands], redo: [] }
}

export function commitDrawingCommand(document: DrawingDocument, command: DrawingCommand): DrawingDocument {
  return applyDrawingEdit(document, [...document.commands, command])
}

export function replaceDrawingCommand(document: DrawingDocument, index: number, command: DrawingCommand): DrawingDocument {
  return applyDrawingEdit(document, document.commands.map((current, position) => position === index ? command : current))
}

export function undoDrawing(document: DrawingDocument): DrawingDocument {
  const commands = document.undo.at(-1)
  if (!commands) return document
  return { commands, undo: document.undo.slice(0, -1), redo: [document.commands, ...document.redo] }
}

export function redoDrawing(document: DrawingDocument): DrawingDocument {
  const [commands, ...redo] = document.redo
  if (!commands) return document
  return { commands, undo: [...document.undo, document.commands], redo }
}

export function zoomDrawingCamera(camera: DrawingCamera, anchor: DrawingPoint, factor: number): DrawingCamera {
  const zoom = clamp(camera.zoom * factor, 0.25, 4)
  const ratio = zoom / camera.zoom
  return { zoom, x: anchor.x - (anchor.x - camera.x) * ratio, y: anchor.y - (anchor.y - camera.y) * ratio }
}

export function measureDrawingText(ctx: CanvasRenderingContext2D, text: string, fontSize: number) {
  ctx.save()
  ctx.font = `${fontSize}px sans-serif`
  const lines = text.split('\n')
  const width = Math.max(fontSize / 2, ...lines.map((line) => ctx.measureText(line).width))
  ctx.restore()
  return { width, height: lines.length * fontSize * 1.2 }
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
  if (command.shape === 'ellipse') {
    ctx.ellipse(left + width / 2, top + height / 2, width / 2, height / 2, 0, 0, Math.PI * 2)
  } else if (command.shape === 'line' || command.shape === 'arrow') {
    ctx.moveTo(start.x, start.y)
    ctx.lineTo(end.x, end.y)
    if (command.shape === 'arrow') {
      const length = Math.min(16, Math.hypot(end.x - start.x, end.y - start.y) / 3)
      const angle = Math.atan2(end.y - start.y, end.x - start.x)
      for (const offset of [-Math.PI / 6, Math.PI / 6]) {
        ctx.moveTo(end.x, end.y)
        ctx.lineTo(end.x - length * Math.cos(angle + offset), end.y - length * Math.sin(angle + offset))
      }
    }
  } else if (command.shape === 'heart') {
    const center = left + width / 2
    ctx.moveTo(center, top + height * 0.25)
    ctx.bezierCurveTo(left, top - height * 0.45, left - width * 0.35, top + height * 0.55, center, top + height)
    ctx.bezierCurveTo(left + width * 1.35, top + height * 0.55, left + width, top - height * 0.45, center, top + height * 0.25)
  } else {
    const vertices = command.shape === 'triangle' ? [[0.5, 0], [1, 1], [0, 1]]
      : command.shape === 'diamond' ? [[0.5, 0], [1, 0.5], [0.5, 1], [0, 0.5]]
      : Array.from({ length: 10 }, (_, index) => {
        const angle = -Math.PI / 2 + index * Math.PI / 5
        const radius = index % 2 ? 0.22 : 0.5
        return [0.5 + radius * Math.cos(angle), 0.5 + radius * Math.sin(angle)]
      })
    vertices.forEach(([x, y], index) => {
      if (index === 0) ctx.moveTo(left + x * width, top + y * height)
      else ctx.lineTo(left + x * width, top + y * height)
    })
    ctx.closePath()
  }
  ctx.stroke()
}

export function renderDrawing(
  ctx: CanvasRenderingContext2D,
  document: DrawingDocument,
  viewport: DrawingViewport,
) {
  ctx.save()
  ctx.clearRect(0, 0, viewport.width, viewport.height)
  ctx.fillStyle = viewport.background
  ctx.fillRect(0, 0, viewport.width, viewport.height)
  if (viewport.camera) {
    const { x, y, zoom } = viewport.camera
    ctx.translate(x, y)
    ctx.scale(zoom, zoom)
  }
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
    command.text.split('\n').forEach((line, index) => {
      ctx.fillText(line, point.x, point.y + index * command.fontSize * 1.2)
    })
  }
  ctx.restore()
}
