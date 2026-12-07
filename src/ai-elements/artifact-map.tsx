'use client';

import { useRef, useState } from 'react';
import { Minus, Plus, RotateCcw } from 'lucide-react';

type Point = readonly [number, number];

export interface ArtifactMapData {
  /** Features use coordinates in a shared, planar map space. */
  bounds: readonly [x: number, y: number, width: number, height: number];
  areas?: readonly { id: string; points: readonly Point[]; kind?: 'water' | 'park' | 'block' }[];
  routes?: readonly { id: string; points: readonly Point[] }[];
  markers?: readonly { id: string; point: Point; label: string; detail?: string }[];
}

export function ArtifactMapView({ map }: { map: ArtifactMapData }) {
  const [x, y, width, height] = map.bounds;
  const [zoom, setZoom] = useState(1);
  const [offset, setOffset] = useState<Point>([0, 0]);
  const [selected, setSelected] = useState<string>();
  const drag = useRef<{ x: number; y: number; offset: Point } | null>(null);
  const marker = map.markers?.find(({ id }) => id === selected);
  const viewWidth = width / zoom;
  const viewHeight = height / zoom;
  const move = (dx: number, dy: number) => setOffset(([left, top]) => [left + dx, top + dy]);
  const adjustZoom = (by: number) => setZoom((current) => Math.min(4, Math.max(1, current + by)));
  const points = (positions: readonly Point[]) => positions.map((point) => point.join(',')).join(' ');

  return (
    <div className="yd-artifact-map">
      <svg role="group" aria-label="地图，方向键平移，使用右侧按钮缩放" tabIndex={0}
        viewBox={`${x + (width - viewWidth) / 2 + offset[0]} ${y + (height - viewHeight) / 2 + offset[1]} ${viewWidth} ${viewHeight}`}
        onKeyDown={(event) => {
          const steps: Record<string, Point> = { ArrowLeft: [-viewWidth / 12, 0], ArrowRight: [viewWidth / 12, 0], ArrowUp: [0, -viewHeight / 12], ArrowDown: [0, viewHeight / 12] };
          if (event.target !== event.currentTarget || !steps[event.key]) return;
          event.preventDefault();
          move(...steps[event.key]);
        }}
        onPointerDown={(event) => {
          if (event.button !== 0 || (event.target as Element).closest('[data-map-marker]')) return;
          event.currentTarget.setPointerCapture(event.pointerId);
          drag.current = { x: event.clientX, y: event.clientY, offset };
        }}
        onPointerMove={(event) => {
          if (!drag.current) return;
          const { width: screenWidth, height: screenHeight } = event.currentTarget.getBoundingClientRect();
          const units = Math.max(viewWidth / screenWidth, viewHeight / screenHeight);
          setOffset([drag.current.offset[0] - (event.clientX - drag.current.x) * units, drag.current.offset[1] - (event.clientY - drag.current.y) * units]);
        }}
        onLostPointerCapture={() => { drag.current = null; }}
      >
        {map.areas?.map((area) => <polygon key={area.id} data-kind={area.kind} points={points(area.points)} />)}
        {map.routes?.map((route) => <polyline key={route.id} points={points(route.points)} vectorEffect="non-scaling-stroke" />)}
        {map.markers?.map((item) => (
          <g key={item.id} data-map-marker="" role="button" tabIndex={0} aria-label={item.label} aria-pressed={item.id === selected}
            transform={`translate(${item.point[0]} ${item.point[1]}) scale(${1 / zoom})`}
            onClick={() => setSelected(item.id)}
            onKeyDown={(event) => {
              if (event.key !== 'Enter' && event.key !== ' ') return;
              event.preventDefault();
              setSelected(item.id);
            }}>
            <circle r={10} /><circle r={3} />
            <text x={15} y={5}>{item.label}</text>
          </g>
        ))}
      </svg>
      <div className="yd-map-controls" role="group" aria-label="地图缩放">
        <button type="button" aria-label="放大地图" disabled={zoom === 4} onClick={() => adjustZoom(0.5)}><Plus size={16} /></button>
        <button type="button" aria-label="缩小地图" disabled={zoom === 1} onClick={() => adjustZoom(-0.5)}><Minus size={16} /></button>
        <button type="button" aria-label="重置地图视角" onClick={() => { setZoom(1); setOffset([0, 0]); }}><RotateCcw size={16} /></button>
      </div>
      {marker && <div className="yd-map-detail" role="status"><strong>{marker.label}</strong>{marker.detail && <p>{marker.detail}</p>}</div>}
    </div>
  );
}
