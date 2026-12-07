'use client';

import { MathBlock as MathBlockView } from './upstream/math-block.js';
import { Citation as InlineCitationView } from './upstream/inline-citation.js';
import { NumberTicker as NumberTickerView } from './upstream/number-ticker.js';
import { DataTable as DataTableView } from './upstream/data-table.js';
import { Chart as ChartView } from './upstream/chart.js';
import { WebSearch as WebSearchView } from "./upstream/web-search.js";
import { LinkPreview as LinkPreviewView } from "./upstream/link-preview.js";
import { ImageGeneration as ImageGenerationView } from "./upstream/image-generation.js";
import { RetrievalChunks as RetrievalChunksView } from "./upstream/retrieval-chunks.js";
import { WebPreview as WebPreviewView } from "./upstream/web-preview.js";
import { Diagram as DiagramView } from "./upstream/diagram.js";
import { FlowGraph as FlowGraphView } from "./upstream/flow-graph.js";
import { SpecSheet as SpecSheetView } from "./upstream/spec-sheet.js";
import { ComparisonCard as ComparisonCardView } from "./upstream/comparison-card.js";
import { Timeline as TimelineView } from "./upstream/timeline.js";
import { useEffect, useState, type ComponentProps, type ReactNode } from 'react';
import { Dialog, DialogContent, DialogTitle } from '../components/dialog.js';
import { cn } from './cn.js';
import { field, mono, paper } from './surfaces.js';
import { announced, clamp, pct, take } from './range.js';

function Card({ slot, className, children, ...props }: ComponentProps<'div'> & { slot: string; children: ReactNode }) {
  return <div data-slot={slot} className={cn(paper, 'yw-element-card', className)} {...props}>{children}</div>;
}

export type WebSearchResult = { title: string; url: string; snippet?: string };

export function WebSearch({ query, results, visibleCount, searching = false, cycle = 0, className }: {
  query: string; results: readonly WebSearchResult[]; visibleCount?: number; searching?: boolean; cycle?: number; className?: string;
}) {
  const sources = results.flatMap(({ title, url, snippet }) => {
    try {
      const parsed = new URL(url);
      return parsed.protocol === 'https:' || parsed.protocol === 'http:'
        ? [{ title, href: parsed.href, domain: parsed.hostname, snippet }] : [];
    } catch { return []; }
  });
  return <WebSearchView query={query} results={sources} visibleResults={visibleCount ?? sources.length} searching={searching} cycle={cycle} className={className} />;
}

export function LinkPreview({ url, ...props }: Omit<ComponentProps<typeof LinkPreviewView>, 'href'> & { url: string }) {
  return <LinkPreviewView href={url} {...props} />;
}

export function InlineCitation({ index, href, title, className }: { index: number; href?: string; title?: string; className?: string }) {
  if (!href) return <sup data-slot="inline-citation" className={className} title={title}>{index}</sup>;
  return <InlineCitationView data-slot="inline-citation" index={index - 1} source={{ url: href, title: title ?? href, snippet: "" }} className={className} />;
}

export function ImageGeneration({ status = 'complete', ...props }: Omit<ComponentProps<typeof ImageGenerationView>, 'generating' | 'failed'> & { status?: 'running' | 'complete' | 'error' }) {
  return <ImageGenerationView {...props} generating={status === 'running'} failed={status === 'error'} />;
}

export type RetrievalChunk = { id?: string; title: string; text: string; score?: number; locator?: string };

export function RetrievalChunks({ query = '', chunks, visibleCount, searching = false, className }: {
  query?: string; chunks: readonly RetrievalChunk[]; visibleCount?: number; searching?: boolean; className?: string;
}) {
  return <RetrievalChunksView query={query} chunks={chunks.map(({ id, title, text, score, locator }, index) => ({
    id: id ?? String(index), source: title, text, score: score ?? 0, locator: locator ?? `片段 ${index + 1}`,
  }))} visibleCount={visibleCount ?? chunks.length} searching={searching} className={className} />;
}

export type ChartVariant = 'area' | 'line' | 'bars';

export function Chart(props: ComponentProps<typeof ChartView>) {
  return <ChartView {...props} />;
}

export function DataTable({ title, columns, rows, className }: {
  title?: string; columns: readonly string[]; rows: readonly (readonly (string | number)[])[]; className?: string;
}) {
  const columnsWithKeys = columns.map((label, index) => ({ key: String(index), label, sortable: true }));
  return <DataTableView caption={title} columns={columnsWithKeys}
    rows={rows.map((row) => Object.fromEntries(row.map((value, index) => [String(index), value])))}
    locale="zh-CN" emptyMessage="暂无数据" className={className} />;
}

export function NumberTicker({ value, prefix = '', suffix = '', decimals = 0, className, label }: {
  value: number; prefix?: string; suffix?: string; decimals?: number; className?: string; label?: string;
}) {
  return <NumberTickerView value={value} label={label ?? ''} prefix={prefix} suffix={suffix} decimals={decimals} className={className} />;
}

export function WebPreview({ url, title, loading = false, children, className }: {
  url: string; title?: string; loading?: boolean; children?: ReactNode; className?: string;
}) {
  const [revision, setRevision] = useState(0);
  let safe: URL | undefined;
  try {
    const parsed = new URL(url);
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') safe = parsed;
  } catch { /* invalid URLs have a local fallback */ }
  return (
    <WebPreviewView
      origin={safe?.host ?? title ?? '网页预览'}
      loading={loading}
      onReload={safe && !children ? () => setRevision((value) => value + 1) : undefined}
      onOpenExternal={safe ? () => window.open(safe.href, '_blank', 'noopener,noreferrer') : undefined}
      className={className}
    >
      {children ?? (safe ? <iframe key={revision} title={title ?? safe.host} src={safe.href} sandbox="allow-scripts" referrerPolicy="no-referrer" className="min-h-48 w-full border-0" /> : <p role="status">无法预览此网页。</p>)}
    </WebPreviewView>
  );
}

export function Diagram({ title = '流程图', source, className }: { title?: string; source: string; className?: string }) {
  const [zoom, setZoom] = useState(1);
  const [expanded, setExpanded] = useState(false);
  const steps = source.split(/\s*(?:→|-->)\s*/).filter(Boolean);
  const renderDiagram = (onExpand?: () => void, layout?: string) => (
    <DiagramView title={title} zoom={zoom} className={layout}
      onZoomIn={() => setZoom((value) => Math.min(2, value + 0.25))}
      onZoomOut={() => setZoom((value) => Math.max(0.5, value - 0.25))}
      onReset={() => setZoom(1)}
      onExpand={onExpand}
    >
      <div className="flex min-h-32 flex-wrap items-center justify-center gap-2 p-4">
        {steps.map((step, index) => (
          <span key={index} className="inline-flex items-center gap-2">
            {index > 0 && <span aria-hidden="true">→</span>}
            <span className="rounded-lg border border-border bg-card px-3 py-2 text-sm">{step}</span>
          </span>
        ))}
      </div>
    </DiagramView>
  );

  return (
    <Dialog open={expanded} onOpenChange={setExpanded}>
      {renderDiagram(() => setExpanded(true), className)}
      <DialogContent className="flex h-dvh w-screen max-w-none flex-col rounded-none p-4 sm:max-w-none">
        <DialogTitle>{title}</DialogTitle>
        {renderDiagram(undefined, 'min-h-0 max-w-none flex-1 [&>div:last-child]:flex-1 [&>div:last-child]:overflow-auto')}
      </DialogContent>
    </Dialog>
  );
}

export type FlowNode = { id: string; label: string; column?: number; row?: number; state?: 'done' | 'active' | 'pending' };
export type FlowEdge = { from: string; to: string; label?: string };

export function FlowGraph({ title, nodes, edges, visibleCount = nodes.length, className }: {
  title?: string; nodes: readonly FlowNode[]; edges: readonly FlowEdge[]; visibleCount?: number; className?: string;
}) {
  return <FlowGraphView aria-label={title} nodes={nodes.map((node, index) => ({
    ...node, column: node.column ?? index, row: node.row ?? 0, state: node.state ?? 'done',
  }))} edges={edges} visibleCount={visibleCount} className={className} />;
}

export function MathBlock({ formula, display = true, className }: { formula: string; display?: boolean; className?: string }) {
  if (!display) return <span data-slot="math-block" className={className}>{formula}</span>;
  return <MathBlockView steps={[{ expression: formula }]} visibleSteps={1} className={className} />;
}

export function MathSyntax({ code }: { code?: string; language?: string; components?: unknown }) {
  return <MathBlock formula={code ?? ''} />;
}

export function SpecSheet({ visibleCount, ...props }: Omit<ComponentProps<typeof SpecSheetView>, 'visibleCount'> & { visibleCount?: number }) {
  return <SpecSheetView {...props} visibleCount={visibleCount ?? props.rows.length} />;
}

export function ComparisonCard({ title, columns, rows, recommendedIndex = -1, reason = '', className }: {
  title?: string; columns: readonly string[]; rows: readonly { label: string; values: readonly string[] }[];
  recommendedIndex?: number; reason?: string; className?: string;
}) {
  return <ComparisonCardView aria-label={title} traitLabels={rows.map(({ label }) => label)} options={columns.map((name, index) => ({
    id: String(index), name, headline: rows[0]?.values[index] ?? '', traits: rows.map(({ values }) => values[index] || false),
  }))} recommendedId={String(recommendedIndex)} reason={reason} className={className} />;
}

export function Timeline({ title, events, visibleCount = events.length, className }: {
  title?: string; events: readonly { id?: string; time?: string; title: string; detail?: string; when?: 'past' | 'now' | 'future' }[];
  visibleCount?: number; className?: string;
}) {
  return <TimelineView aria-label={title} events={events.map(({ id, time, when, ...event }, index) => ({
    ...event, id: id ?? String(index), time: time ?? '', when: when ?? 'past',
  }))} visibleCount={visibleCount} className={className} />;
}

export function progressNow(value: number, max = 100) {
  return announced(pct(value, max));
}
