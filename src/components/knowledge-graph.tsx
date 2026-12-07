import { useEffect, useMemo, useRef, useState } from "react";

import { Minus, Plus, Scan } from "lucide-react";

import { layoutGraph, type GraphLayoutKind, type GraphPoint } from "../lib/knowledge-graph-layout.js";


export type KnowledgeGraphNode = {
  id: string;
  tone?: number;
  label: string;
  focus?: boolean;
  core?: boolean;
};

export type KnowledgeGraphEdge = {
  id: string;
  source: string;
  target: string;
  label: string;
};

type Transform = { x: number; y: number; k: number };

const TONE_COUNT = 6;
const EMPTY_POINTS = new Map<string, GraphPoint>();

/** 画布只负责布局、缩放和点选。调用方提供需要展示的节点和关系。 */
export type { GraphLayoutKind } from "../lib/knowledge-graph-layout.js";

export function KnowledgeGraph({
  nodes,
  edges,
  layout = "burst",
  selectedId = "",
  selectedEdgeId = "",
  onSelectNode,
  onSelectEdge,
  onClear,
}: {
  nodes: KnowledgeGraphNode[];
  edges: KnowledgeGraphEdge[];
  layout?: GraphLayoutKind;
  selectedId?: string;
  selectedEdgeId?: string;
  onSelectNode?: (objectId: string) => void;
  onSelectEdge?: (relationId: string) => void;
  onClear?: () => void;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fittedPoints = useRef<Map<string, GraphPoint> | null>(null);
  const transformRef = useRef<Transform>({ x: 0, y: 0, k: 1 });
  const dragRef = useRef<{ x: number; y: number; moved: boolean } | null>(null);
  const drawRef = useRef<() => void>(() => undefined);
  const [size, setSize] = useState({ width: 0, height: 0 });
  const [hoverId, setHoverId] = useState("");
  const signature = JSON.stringify({
    nodes: nodes.map(({ id, core, focus }) => [id, layout === "ring" ? !!focus : !!core]),
    edges: edges.map(({ source, target }) => ({ source, target })),
  });
  const [result, setResult] = useState<{
    signature: string;
    layout: GraphLayoutKind;
    points?: Map<string, GraphPoint>;
  }>();
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    const input = JSON.parse(signature) as {
      nodes: [string, boolean][];
      edges: { source: string; target: string }[];
    };
    void layoutGraph(
      input.nodes.map(([id]) => id),
      input.edges,
      new Set(input.nodes.filter(([, anchor]) => anchor).map(([id]) => id)),
      layout,
      controller.signal,
    ).then(
      (points) => {
        if (!controller.signal.aborted) setResult({ signature, layout, points });
      },
      () => {
        if (!controller.signal.aborted) setResult({ signature, layout });
      },
    );
    return () => controller.abort();
  }, [signature, layout, attempt]);
  const current = result?.signature === signature && result.layout === layout ? result : undefined;
  const points = current?.points ?? EMPTY_POINTS;
  const loading = nodes.length > 0 && !current;
  const failed = current && !current.points;
  const nodeById = useMemo(() => new Map(nodes.map((node) => [node.id, node])), [nodes]);
  const curves = useMemo(() => {
    const groups = new Map<string, KnowledgeGraphEdge[]>();
    for (const edge of edges) {
      const key = JSON.stringify([edge.source, edge.target].sort());
      const group = groups.get(key) ?? [];
      group.push(edge);
      groups.set(key, group);
    }
    const result = new Map<string, GraphPoint>();
    for (const group of groups.values()) {
      group.sort((a, b) => a.id.localeCompare(b.id));
      group.forEach((edge, index) => {
        const from = points.get(edge.source);
        const to = points.get(edge.target);
        if (!from || !to) return;
        const length = Math.hypot(to.x - from.x, to.y - from.y) || 1;
        // 使用统一端点方向分配曲率，反向关系也不会覆盖同一条线。
        const offset = (index - (group.length - 1) / 2) * 10 * (edge.source < edge.target ? 1 : -1);
        result.set(edge.id, {
          x: (from.x + to.x) / 2 - ((to.y - from.y) / length) * offset,
          y: (from.y + to.y) / 2 + ((to.x - from.x) / length) * offset,
        });
      });
    }
    return result;
  }, [edges, points]);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    const observer = new ResizeObserver(() => {
      setSize({ width: wrap.clientWidth, height: wrap.clientHeight });
    });
    observer.observe(wrap);
    setSize({ width: wrap.clientWidth, height: wrap.clientHeight });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (
      points.size === 0 ||
      size.width === 0 ||
      size.height === 0 ||
      fittedPoints.current === points
    )
      return;
    // 首次可见或图数据变化时适配；切换窄屏面板与主题不覆盖用户缩放/平移。
    transformRef.current = fitTransform(nodes, points, size.width, size.height);
    fittedPoints.current = points;
  }, [nodes, points, size.width, size.height]);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    const onWheel = (event: WheelEvent) => {
      event.preventDefault();
      const rect = wrap.getBoundingClientRect();
      transformRef.current = zoomAt(
        transformRef.current,
        event.clientX - rect.left,
        event.clientY - rect.top,
        event.deltaY < 0 ? 1.12 : 1 / 1.12,
      );
      drawRef.current();
    };
    wrap.addEventListener("wheel", onWheel, { passive: false });
    return () => wrap.removeEventListener("wheel", onWheel);
  }, [size.width, size.height]);

  useEffect(() => {
    // Canvas 不随 CSS 自动重绘；外观变化只更新像素，保留用户视角与选择。
    const observer = new MutationObserver(() => drawRef.current());
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class", "style"],
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    draw();
  });

  drawRef.current = draw;

  function draw() {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const width = wrap.clientWidth;
    const height = wrap.clientHeight;
    const ratio = window.devicePixelRatio || 1;
    canvas.width = Math.max(1, Math.floor(width * ratio));
    canvas.height = Math.max(1, Math.floor(height * ratio));
    const context = canvas.getContext("2d");
    if (!context) return;
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    const colors = readColors(wrap);
    const transform = transformRef.current;
    context.clearRect(0, 0, width, height);
    context.save();
    context.translate(transform.x, transform.y);
    context.scale(transform.k, transform.k);
    const selected = selectedId ? nodeById.get(selectedId) : undefined;
    const near = selected ? neighborIds(selected.id, edges) : null;
    for (const edge of edges) {
      const from = points.get(edge.source);
      const to = points.get(edge.target);
      if (!from || !to) continue;
      const active =
        edge.id === selectedEdgeId || edge.source === selectedId || edge.target === selectedId;
      const emphasized = selected || selectedEdgeId;
      context.globalAlpha = active ? 0.8 : emphasized ? 0.38 : 0.65;
      context.strokeStyle = active ? colors.active : colors.line;
      context.lineWidth = (active ? 1.65 : 1) / transform.k;
      context.beginPath();
      context.moveTo(from.x, from.y);
      const control = curves.get(edge.id) ?? from;
      context.quadraticCurveTo(control.x, control.y, to.x, to.y);
      context.stroke();
      if (edge.source === edge.target) {
        context.beginPath();
        context.arc(from.x + 12, from.y - 12, 14, 0, Math.PI * 2);
        context.stroke();
      } else if (active || edges.length <= 18) {
        const angle = Math.atan2(to.y - control.y, to.x - control.x);
        const target = nodeById.get(edge.target);
        const radius = nodeRadius(target) + 2 / transform.k;
        const x = to.x - Math.cos(angle) * radius;
        const y = to.y - Math.sin(angle) * radius;
        const arrowSize = 5 / transform.k;
        context.fillStyle = context.strokeStyle;
        context.beginPath();
        context.moveTo(x, y);
        context.lineTo(
          x - Math.cos(angle - 0.45) * arrowSize,
          y - Math.sin(angle - 0.45) * arrowSize,
        );
        context.lineTo(
          x - Math.cos(angle + 0.45) * arrowSize,
          y - Math.sin(angle + 0.45) * arrowSize,
        );
        context.fill();
      }
    }
    const coreCount = nodes.reduce((count, node) => count + (node.core ? 1 : 0), 0);
    for (const node of nodes) {
      const point = points.get(node.id);
      if (!point) continue;
      const size = nodeRadius(node);
      const dimmed = near && !near.has(node.id);
      const highlighted = node.id === selectedId || node.id === hoverId;
      const tone = colors.tones[node.tone ?? 0] ?? colors.muted;
      const opacity = dimmed ? 0.42 : 1;
      if (node.core || highlighted) {
        context.globalAlpha = 0.15 * opacity;
        context.fillStyle = tone;
        context.beginPath();
        context.arc(point.x, point.y, size + 6 / transform.k, 0, Math.PI * 2);
        context.fill();
      }
      context.globalAlpha = opacity;
      context.fillStyle = colors.panel;
      context.strokeStyle = tone;
      context.lineWidth = (highlighted ? 2.5 : 1.6) / transform.k;
      context.beginPath();
      context.arc(point.x, point.y, size, 0, Math.PI * 2);
      context.fill();
      context.stroke();

      context.fillStyle = tone;
      context.beginPath();
      context.arc(point.x, point.y, size * (node.core ? 0.56 : 0.48), 0, Math.PI * 2);
      context.fill();
    }
    context.restore();
    context.globalAlpha = 1;
    context.font = "12px sans-serif";
    // 标签以屏幕像素绘制，缩放到总览时也要避开对象和已放置的标签。
    const occupied: Array<{ x: number; y: number; width: number; height: number }> = nodes.flatMap(
      (node) => {
        const point = points.get(node.id);
        if (!point) return [];
        const [x, y] = apply(transform, point);
        const radius = nodeRadius(node) * transform.k + 2;
        return [{ x: x - radius, y: y - radius, width: radius * 2, height: radius * 2 }];
      },
    );
    const wrapBox = wrap.getBoundingClientRect();
    for (const overlay of (wrap.parentElement ?? wrap).querySelectorAll(
      ".yd-knowledge-zoom",
    )) {
      const rect = overlay.getBoundingClientRect();
      occupied.push({
        x: rect.left - wrapBox.left,
        y: rect.top - wrapBox.top,
        width: rect.width,
        height: rect.height,
      });
    }
    const labelAt = (
      text: string, x: number, y: number, priority = false, core = false, relation = false,
    ) => {
      if (!text || x < 0 || y < 0 || x > width || y > height) return;
      const textSize = relation ? 11 : 13;
      context.font = `${core ? 600 : 500} ${textSize}px ${colors.font}`;
      const characters = Array.from(text);
      const short = characters.length > 18 ? `${characters.slice(0, 17).join("")}…` : text;
      const labelWidth = context.measureText(short).width + (relation ? 16 : 12);
      const labelHeight = relation ? 22 : 25;
      const anchorX = relation ? x - labelWidth / 2 : x;
      const anchorY = y - labelHeight / 2;
      const box = {
        x: Math.max(2, Math.min(anchorX, width - labelWidth - 2)),
        y: Math.max(2, Math.min(anchorY, height - labelHeight - 2)),
        width: labelWidth,
        height: labelHeight,
      };
      const collides = () =>
        occupied.some(
          (other) =>
            box.x < other.x + other.width &&
            box.x + box.width > other.x &&
            box.y < other.y + other.height &&
            box.y + box.height > other.y,
        );
      if (collides()) {
        if (!priority) return;
        // 在二维空间找空位，不能在纵向尝试失败后继续叠画核心名称。
        const initialX = box.x;
        search: for (const dx of [
          0,
          -labelWidth / 2 - 12,
          labelWidth / 2 + 12,
          -labelWidth - 12,
          labelWidth + 12,
        ]) {
          for (const dy of [
            15,
            -labelHeight - 14,
            37,
            -labelHeight - 36,
            59,
            -labelHeight - 58,
            81,
            -labelHeight - 80,
          ]) {
            box.x = Math.max(0, Math.min(initialX + dx, width - labelWidth));
            box.y = Math.max(0, Math.min(y + dy, height - labelHeight));
            if (!collides()) break search;
          }
        }
        if (collides()) return;
      }
      if (core && (Math.abs(box.x - anchorX) > 12 || Math.abs(box.y - anchorY) > 12)) {
        // 名称移开后保留引线，避免把相邻核心的名称误认到另一个对象上。
        context.strokeStyle = colors.muted;
        context.globalAlpha = 0.45;
        context.lineWidth = 0.7;
        context.beginPath();
        context.moveTo(x, y);
        context.lineTo(
          Math.max(box.x, Math.min(x, box.x + labelWidth)),
          Math.max(box.y, Math.min(y, box.y + labelHeight)),
        );
        context.stroke();
        context.globalAlpha = 1;
      }
      occupied.push(box);
      context.beginPath();
      context.roundRect(box.x, box.y, box.width, box.height, relation ? 11 : 6);
      context.fillStyle = relation ? colors.relation : colors.panel;
      context.fill();
      if (relation || core) {
        context.lineWidth = 1;
        context.strokeStyle = colors.border;
        context.stroke();
      }
      context.fillStyle = relation ? colors.muted : colors.foreground;
      context.textBaseline = "middle";
      context.fillText(short, box.x + (relation ? 8 : 6), box.y + box.height / 2);
    };
    const labelCores = transform.k >= 0.45 || coreCount <= 16;
    const sparse = nodes.length <= 24;
    const candidates = nodes.filter(
      (node) =>
        node.id === selectedId ||
        node.id === hoverId ||
        node.focus ||
        (node.core && labelCores) ||
        sparse ||
        ((transform.k > 1.15 || near?.has(node.id)) && (!near || near.has(node.id))),
    );
    candidates.sort(
      (a, b) =>
        Number(b.id === selectedId) - Number(a.id === selectedId) ||
        Number(b.id === hoverId) - Number(a.id === hoverId) ||
        Number(b.core) - Number(a.core),
    );
    for (const node of candidates) {
      const point = points.get(node.id);
      if (!point) continue;
      const [x, y] = apply(transform, point);
      labelAt(
        node.label,
        x + nodeRadius(node) * transform.k + (node.core ? 10 : 5),
        y,
        node.core || node.focus || node.id === selectedId || node.id === hoverId,
        node.core || node.focus,
      );
    }
    for (const edge of edges) {
      if (
        edges.length > 18 && edge.id !== selectedEdgeId &&
        !(transform.k > 1.8 && (edge.source === selectedId || edge.target === selectedId))
      )
        continue;
      const from = points.get(edge.source);
      const to = points.get(edge.target);
      if (!from || !to) continue;
      const control = curves.get(edge.id) ?? from;
      const [x, y] = apply(transform, curvePoint(from, control, to, 0.5));
      labelAt(edge.label, x, y, edge.id === selectedEdgeId, false, true);
    }
  }

  function hitNode(clientX: number, clientY: number): string {
    const wrap = wrapRef.current;
    if (!wrap) return "";
    const rect = wrap.getBoundingClientRect();
    const transform = transformRef.current;
    const x = (clientX - rect.left - transform.x) / transform.k;
    const y = (clientY - rect.top - transform.y) / transform.k;
    let found = "";
    let best = Number.POSITIVE_INFINITY;
    for (const node of nodes) {
      const point = points.get(node.id);
      if (!point) continue;
      const distance = Math.hypot(point.x - x, point.y - y);
      if (distance < best && distance <= Math.max(nodeRadius(node), 14 / transform.k)) {
        best = distance;
        found = node.id;
      }
    }
    return found;
  }

  function hitEdge(clientX: number, clientY: number): string {
    const wrap = wrapRef.current;
    if (!wrap) return "";
    const rect = wrap.getBoundingClientRect();
    const transform = transformRef.current;
    const x = (clientX - rect.left - transform.x) / transform.k;
    const y = (clientY - rect.top - transform.y) / transform.k;
    let found = "";
    let best = 8 / transform.k;
    for (const edge of edges) {
      const from = points.get(edge.source);
      const to = points.get(edge.target);
      if (!from || !to) continue;
      const control = curves.get(edge.id) ?? from;
      let distance =
        edge.source === edge.target
          ? Math.abs(Math.hypot(x - from.x - 12, y - from.y + 12) - 14)
          : Number.POSITIVE_INFINITY;
      if (edge.source !== edge.target) {
        for (let step = 0; step < 16; step++) {
          distance = Math.min(
            distance,
            distanceToSegment(
              x,
              y,
              curvePoint(from, control, to, step / 16),
              curvePoint(from, control, to, (step + 1) / 16),
            ),
          );
        }
      }
      if (distance < best) {
        best = distance;
        found = edge.id;
      }
    }
    return found;
  }

  return (
    <div
      ref={wrapRef}
      className="yd-knowledge-canvas"
      aria-busy={loading}
      data-hovering-node={hoverId ? true : undefined}
      onPointerLeave={() => setHoverId("")}
      onPointerDown={(event) => {
        if (event.button !== 0) return;
        dragRef.current = { x: event.clientX, y: event.clientY, moved: false };
        event.currentTarget.setPointerCapture(event.pointerId);
      }}
      onPointerMove={(event) => {
        const drag = dragRef.current;
        if (!drag) {
          setHoverId(hitNode(event.clientX, event.clientY));
          return;
        }
        const dx = event.clientX - drag.x;
        const dy = event.clientY - drag.y;
        if (Math.hypot(dx, dy) > 3) drag.moved = true;
        drag.x = event.clientX;
        drag.y = event.clientY;
        transformRef.current = {
          ...transformRef.current,
          x: transformRef.current.x + dx,
          y: transformRef.current.y + dy,
        };
        draw();
      }}
      onPointerUp={(event) => {
        const drag = dragRef.current;
        dragRef.current = null;
        if (event.currentTarget.hasPointerCapture(event.pointerId))
          event.currentTarget.releasePointerCapture(event.pointerId);
        if (!drag || drag.moved) return;
        const nodeId = hitNode(event.clientX, event.clientY);
        if (nodeId) {
          onSelectNode?.(nodeId);
          return;
        }
        const edgeId = hitEdge(event.clientX, event.clientY);
        if (edgeId) {
          onSelectEdge?.(edgeId);
          return;
        }
        onClear?.();
      }}
      onPointerCancel={() => {
        dragRef.current = null;
      }}
      onLostPointerCapture={() => {
        dragRef.current = null;
      }}
    >
      <canvas ref={canvasRef} aria-label="知识图谱，可缩放拖动，点击节点或关系选择" />
      {loading || failed ? (
        <div className="yd-knowledge-layout-state" onPointerDown={(event) => event.stopPropagation()}>
          {loading ? (
            <span role="status">正在排列图谱…</span>
          ) : (
            <button type="button" onClick={() => {
              setResult(undefined);
              setAttempt((count) => count + 1);
            }}>
              图谱布局失败，重试
            </button>
          )}
        </div>
      ) : null}
      <div className="yd-knowledge-zoom" onPointerDown={(event) => event.stopPropagation()}>
        <button
          type="button"
          aria-label="放大"
          onClick={() => {
            const wrap = wrapRef.current;
            if (!wrap) return;
            transformRef.current = zoomAt(
              transformRef.current,
              wrap.clientWidth / 2,
              wrap.clientHeight / 2,
              1.25,
            );
            draw();
          }}
        >
          <Plus size={14} strokeWidth={1.5} aria-hidden />
        </button>
        <button
          type="button"
          aria-label="缩小"
          onClick={() => {
            const wrap = wrapRef.current;
            if (!wrap) return;
            transformRef.current = zoomAt(
              transformRef.current,
              wrap.clientWidth / 2,
              wrap.clientHeight / 2,
              0.8,
            );
            draw();
          }}
        >
          <Minus size={14} strokeWidth={1.5} aria-hidden />
        </button>
        <button
          type="button"
          aria-label="适应画布"
          disabled={!points.size}
          onClick={() => {
            transformRef.current = fitTransform(nodes, points, size.width, size.height);
            draw();
          }}
        >
          <Scan size={14} strokeWidth={1.5} aria-hidden />
        </button>
      </div>
    </div>
  );
}

function neighborIds(id: string, edges: KnowledgeGraphEdge[]): Set<string> {
  const ids = new Set<string>([id]);
  for (const edge of edges) {
    if (edge.source === id) ids.add(edge.target);
    if (edge.target === id) ids.add(edge.source);
  }
  return ids;
}

function apply(transform: Transform, point: GraphPoint): [number, number] {
  return [point.x * transform.k + transform.x, point.y * transform.k + transform.y];
}

function zoomAt(transform: Transform, x: number, y: number, factor: number): Transform {
  const k = Math.min(8, Math.max(0.08, transform.k * factor));
  const ratio = k / transform.k;
  return { k, x: x - (x - transform.x) * ratio, y: y - (y - transform.y) * ratio };
}

function fitTransform(
  nodes: KnowledgeGraphNode[],
  points: Map<string, GraphPoint>,
  width: number,
  height: number,
): Transform {
  if (nodes.length === 0 || width < 40 || height < 40) return { x: 40, y: 40, k: 1 };
  let minX = Number.POSITIVE_INFINITY;
  let minY = Number.POSITIVE_INFINITY;
  let maxX = Number.NEGATIVE_INFINITY;
  let maxY = Number.NEGATIVE_INFINITY;
  for (const node of nodes) {
    const point = points.get(node.id);
    if (!point) continue;
    minX = Math.min(minX, point.x);
    minY = Math.min(minY, point.y);
    maxX = Math.max(maxX, point.x);
    maxY = Math.max(maxY, point.y);
  }
  const k = Math.min(
    2,
    Math.max(40, width - 140) / Math.max(40, maxX - minX),
    Math.max(40, height - 144) / Math.max(40, maxY - minY),
  );
  return {
    k,
    x: width / 2 - ((minX + maxX) / 2) * k,
    y: (height - 24) / 2 - ((minY + maxY) / 2) * k,
  };
}

function distanceToSegment(x: number, y: number, from: GraphPoint, to: GraphPoint): number {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const length = dx * dx + dy * dy;
  if (length === 0) return Math.hypot(x - from.x, y - from.y);
  const t = Math.min(1, Math.max(0, ((x - from.x) * dx + (y - from.y) * dy) / length));
  return Math.hypot(x - (from.x + t * dx), y - (from.y + t * dy));
}

function curvePoint(from: GraphPoint, control: GraphPoint, to: GraphPoint, t: number): GraphPoint {
  const a = (1 - t) ** 2;
  const b = 2 * (1 - t) * t;
  return {
    x: a * from.x + b * control.x + t * t * to.x,
    y: a * from.y + b * control.y + t * t * to.y,
  };
}

function nodeRadius(node?: KnowledgeGraphNode): number {
  return node?.core ? 11 : node?.focus ? 8 : 5.5;
}

function readColors(wrap: HTMLElement) {
  const probe = document.createElement("i");
  probe.className = "yd-knowledge-swatch";
  wrap.append(probe);
  const paint = (value: string) => {
    probe.style.color = value;
    return getComputedStyle(probe).color;
  };
  const foreground = paint("var(--foreground)");
  const muted = paint("var(--muted-foreground)");
  const panel = paint("var(--card)");
  const line = paint("var(--yd-graph-line)");
  const active = paint("var(--yd-graph-active)");
  const border = paint("var(--border)");
  const relation = paint("var(--yd-graph-surface)");
  const font = getComputedStyle(wrap).fontFamily;
  probe.style.color = "";
  const tones = Array.from({ length: TONE_COUNT }, (_, tone) => {
    probe.dataset.tone = String(tone);
    return getComputedStyle(probe).backgroundColor;
  });
  probe.remove();
  return { foreground, muted, panel, line, active, border, relation, font, tones };
}
