'use client';

import { useEffect, useRef, useState, type ReactNode, type RefObject } from 'react';
import { ChevronLeft, ChevronRight, Code2, Copy, Download, Eye, ExternalLink, FileText, Maximize, Minimize } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/select.js';
import { WorksheetGrid } from './worksheet-grid.js';
import { ArtifactMapView, type ArtifactMapData } from './artifact-map.js';
import { SyntaxHighlighter as ShikiHighlighter } from './shiki-highlighter.js';
export type { ArtifactMapData } from './artifact-map.js';

export type ArtifactPreviewKind = 'docx' | 'pptx' | 'xlsx' | 'pdf' | 'html' | 'map';
export interface ArtifactPreviewPage { id: string; url: string; label?: string }
export interface ArtifactPreviewSheet {
  id: string;
  name: string;
  columns: readonly string[];
  rows: readonly (readonly (string | number | boolean | null)[])[];
  truncated?: boolean;
}

export interface ArtifactPreviewProps {
  artifact: {
    id: string;
    revision?: string | number;
    name: string;
    downloadUrl?: string;
  } & (
    | { kind: 'docx' | 'pptx' | 'pdf'; pages?: readonly ArtifactPreviewPage[]; pdfUrl?: string }
    | { kind: 'xlsx'; sheets?: readonly ArtifactPreviewSheet[] }
    | { kind: 'map'; map?: ArtifactMapData }
    | { kind: 'html'; source?: string; previewHtml?: string }
  );
  status: 'generating' | 'preparing' | 'ready' | 'error';
  error?: string;
}

const statusLabels = {
  generating: '正在生成文件',
  preparing: '正在准备预览',
  ready: '可预览',
  error: '预览生成失败',
};

function fileUrl(value?: string) {
  if (!value?.trim()) return undefined;
  try {
    const url = new URL(value, 'https://artifact.invalid/');
    if (['http:', 'https:', 'blob:'].includes(url.protocol)) return value;
  } catch {
    return undefined;
  }
}

function PreviewSelect({ label, value, options, onChange, container }: {
  label: string;
  value: string;
  options: readonly { value: string; label: string }[];
  onChange: (value: string) => void;
  container: RefObject<HTMLElement | null>;
}) {
  return (
    <Select value={value} onValueChange={(next) => { if (next !== null) onChange(next); }}>
      <SelectTrigger aria-label={label} className="yd-artifact-select">
        <SelectValue>{options.find((option) => option.value === value)?.label}</SelectValue>
      </SelectTrigger>
      <SelectContent portalContainer={container} align="start">
        {options.map((option) => <SelectItem key={option.value} value={option.value}>{option.label}</SelectItem>)}
      </SelectContent>
    </Select>
  );
}

type ToolbarProps = { actions: ReactNode; container: RefObject<HTMLElement | null> };

function PreviewToolbar({ children, actions }: { children?: ReactNode; actions: ReactNode }) {
  return (
    <div className="yd-artifact-tools" role="group" aria-label="预览工具栏">
      {children}
      <div className="yd-artifact-actions">{actions}</div>
    </div>
  );
}

function PagePreview({ name, pages, slides, actions, container }: ToolbarProps & {
  name: string;
  pages: readonly ArtifactPreviewPage[];
  slides: boolean;
}) {
  const [index, setIndex] = useState(0);
  const [zoom, setZoom] = useState(100);
  const pageIndex = Math.min(index, pages.length - 1);
  const page = pages[pageIndex];
  const imageUrl = fileUrl(page?.url);
  if (!page) return <PreviewToolbar actions={actions} />;

  return (
    <>
      <PreviewToolbar actions={actions}>
        <button type="button" title="上一页" aria-label="上一页" disabled={pageIndex === 0} onClick={() => setIndex(pageIndex - 1)}><ChevronLeft size={16} /></button>
        <span aria-live="polite">{pageIndex + 1} / {pages.length}{slides ? ' 张' : ' 页'}</span>
        <button type="button" title="下一页" aria-label="下一页" disabled={pageIndex === pages.length - 1} onClick={() => setIndex(pageIndex + 1)}><ChevronRight size={16} /></button>
        <PreviewSelect label="缩放" value={String(zoom)} options={[75, 100, 125, 150].map((value) => ({ value: String(value), label: `${value}%` }))}
          onChange={(value) => setZoom(Number(value))} container={container} />
      </PreviewToolbar>
      <div className={slides ? "yd-artifact-page yd-artifact-slides" : "yd-artifact-page"} tabIndex={0} role="region" aria-label="文档页面">
        {imageUrl
          ? <img key={page.id} src={imageUrl} alt={page.label ?? `${name}第 ${pageIndex + 1} 页`} style={{ width: `${zoom}%` }} />
          : <p>该页面暂无预览。</p>}
      </div>
    </>
  );
}

function SheetPreview({ sheets, actions, container }: ToolbarProps & { sheets: readonly ArtifactPreviewSheet[] }) {
  const [selected, setSelected] = useState<string>();
  const sheet = sheets.find(({ id }) => id === selected) ?? sheets[0];
  if (!sheet) return <PreviewToolbar actions={actions} />;

  return (
    <>
      <PreviewToolbar actions={actions}>
        <PreviewSelect label="工作表" value={sheet.id} options={sheets.map(({ id, name }) => ({ value: id, label: name }))}
          onChange={setSelected} container={container} />
      </PreviewToolbar>
      <WorksheetGrid key={sheet.id} name={sheet.name} columns={sheet.columns} rows={sheet.rows} />
      {sheet.truncated && <p>仅显示部分单元格，下载原文件可查看完整工作表。</p>}
    </>
  );
}

const previewPolicy = '<!doctype html><meta http-equiv="Content-Security-Policy" content="default-src \'none\'; img-src data:; style-src \'unsafe-inline\'; form-action \'none\'; base-uri \'none\'">';

function useBrowserPreviewUrl(html: string | undefined) {
  const [preview, setPreview] = useState<{ html: string; url: string }>();

  useEffect(() => {
    if (html === undefined) return;
    const srcDoc = (previewPolicy + html).replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
    const document = `<!doctype html><html lang="zh-CN"><meta charset="utf-8"><title>HTML 预览</title>
<meta http-equiv="Content-Security-Policy" content="script-src 'none'; style-src 'unsafe-inline'; object-src 'none'; base-uri 'none'">
<style>body{margin:0}iframe{display:block;width:100%;height:100vh;border:0}</style>
<iframe title="HTML 预览" sandbox="" referrerpolicy="no-referrer" srcdoc="${srcDoc}"></iframe></html>`;
    const url = URL.createObjectURL(new Blob([document], { type: 'text/html;charset=utf-8' }));
    setPreview({ html, url });
    return () => URL.revokeObjectURL(url);
  }, [html]);

  return preview?.html === html ? preview?.url : undefined;
}

function HtmlArtifactPreview({ artifact, status, actions }: {
  actions: ReactNode;
  artifact: Extract<ArtifactPreviewProps['artifact'], { kind: 'html' }>;
  status: ArtifactPreviewProps['status'];
}) {
  const [view, setView] = useState<'preview' | 'source'>();
  const [copyState, setCopyState] = useState('');
  const html = artifact.previewHtml ?? (status === 'ready' ? artifact.source : undefined);
  const browserPreviewUrl = useBrowserPreviewUrl(html);
  const sourceVisible = (view ?? (html === undefined ? 'source' : 'preview')) === 'source';

  return (
    <>
      <PreviewToolbar actions={(
        <>
          {browserPreviewUrl && (
            <a href={browserPreviewUrl} target="_blank" rel="noopener noreferrer" aria-label="在浏览器打开" title="在浏览器打开">
              <ExternalLink size={16} />
            </a>
          )}
          {actions}
        </>
      )}>
        <div className="yd-artifact-html-switch" role="group" aria-label="HTML 视图">
          <button type="button" aria-label="源码" title="源码" aria-pressed={sourceVisible} onClick={() => { setView('source'); setCopyState(''); }}><Code2 size={17} /></button>
          <button type="button" aria-label="预览" title="预览" aria-pressed={!sourceVisible} onClick={() => { setView('preview'); setCopyState(''); }}><Eye size={17} /></button>
        </div>
        {sourceVisible && artifact.source !== undefined && <button type="button" aria-label="复制源码" title="复制源码" onClick={async () => {
          try {
            await navigator.clipboard.writeText(artifact.source ?? '');
            setCopyState('已复制');
          } catch {
            setCopyState('无法复制，请选中源码手动复制');
          }
        }}><Copy size={16} /></button>}
      </PreviewToolbar>
      {copyState && <span role="status">{copyState}</span>}
      {sourceVisible
        ? <div className="yd-artifact-source" tabIndex={0} role="region" aria-label="HTML 源码"><ShikiHighlighter code={artifact.source || "等待源码…"} language="html" streaming={status === "generating"} /></div>
        : html === undefined
          ? <p>{status === 'error' ? '暂无可用的页面预览。' : '等待完整页面…'}</p>
          : <iframe className="yd-artifact-html" title={artifact.name} sandbox="" referrerPolicy="no-referrer" srcDoc={previewPolicy + html} />}
    </>
  );
}

/** 在同一张会话卡片中展示文件生成状态、预览及原文件下载。 */
export function ArtifactPreview({ artifact, status, error }: ArtifactPreviewProps) {
  const card = useRef<HTMLElement>(null);
  const fullscreenButton = useRef<HTMLButtonElement>(null);
  const [fullscreen, setFullscreen] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const isExpanded = fullscreen || expanded;
  const downloadUrl = fileUrl(artifact.downloadUrl);
  const pdfUrl = 'pdfUrl' in artifact ? fileUrl(artifact.pdfUrl) : undefined;
  const openUrl = pdfUrl ?? downloadUrl;
  useEffect(() => {
    const element = card.current;
    const doc = element?.ownerDocument;
    if (!doc) return;
    const update = () => setFullscreen(doc.fullscreenElement === element);
    doc.addEventListener('fullscreenchange', update);
    return () => doc.removeEventListener('fullscreenchange', update);
  }, []);

  async function toggleFullscreen() {
    const element = card.current;
    if (!element) return;
    if (expanded) {
      setExpanded(false);
    } else if (fullscreen) {
      await element.ownerDocument.exitFullscreen();
    } else {
      try {
        await element.requestFullscreen();
      } catch {
        setExpanded(true);
      }
    }
  }

  const actions = (
    <>
      <button ref={fullscreenButton} type="button" aria-label={isExpanded ? '退出全屏' : '全屏'} title={isExpanded ? '退出全屏' : '全屏'} onClick={() => void toggleFullscreen()}>
        {isExpanded ? <Minimize size={16} /> : <Maximize size={16} />}
      </button>
      {openUrl && (pdfUrl || artifact.kind !== 'html') && (
        <a href={openUrl} target="_blank" rel="noopener noreferrer" aria-label={pdfUrl ? '打开 PDF' : '打开原文件'} title={pdfUrl ? '打开 PDF' : '打开原文件'}><ExternalLink size={16} /></a>
      )}
      {downloadUrl && (
        <a href={downloadUrl} download={artifact.name} target="_blank" rel="noopener noreferrer" aria-label="下载原文件" title="下载原文件"><Download size={16} /></a>
      )}
    </>
  );
  const canShow = status === 'ready' || status === 'error';
  const empty = status === 'ready' && (
    artifact.kind === 'map' ? !artifact.map
      : artifact.kind === 'xlsx' ? !artifact.sheets?.length
      : artifact.kind === 'html' ? artifact.source === undefined && artifact.previewHtml === undefined
        : !artifact.pages?.length && !fileUrl(artifact.pdfUrl)
  );
  const previewKey = JSON.stringify([artifact.id, artifact.revision, artifact.kind]);

  return (
    <article ref={card} className="yd-artifact-preview" data-expanded={isExpanded || undefined} aria-label={artifact.name}
      onKeyDown={(event) => {
        if (expanded && event.key === 'Escape' && !event.defaultPrevented) {
          setExpanded(false);
          fullscreenButton.current?.focus();
        }
      }}>
      <header className="yd-artifact-header">
        <FileText size={20} aria-hidden="true" />
        <div><strong>{artifact.name}</strong><span role="status">{statusLabels[status]}</span></div>
      </header>
      {status === 'error' && error && <p role="alert">{error}</p>}
      {empty && <p>当前文件暂无预览。</p>}
      {!canShow && artifact.kind !== 'html' && <PreviewToolbar actions={actions} />}
      {artifact.kind === 'html' && <HtmlArtifactPreview key={previewKey} artifact={artifact} status={status} actions={actions} />}
      {canShow && (artifact.kind === 'docx' || artifact.kind === 'pptx' || artifact.kind === 'pdf') &&
        <PagePreview key={previewKey} name={artifact.name} pages={artifact.pages ?? []} slides={artifact.kind === 'pptx'} actions={actions} container={card} />}
      {canShow && artifact.kind === 'map' && <>
        <PreviewToolbar actions={actions} />
        {artifact.map && <ArtifactMapView key={previewKey} map={artifact.map} />}
      </>}
      {canShow && artifact.kind === 'xlsx' && <SheetPreview key={previewKey} sheets={artifact.sheets ?? []} actions={actions} container={card} />}
    </article>
  );
}
