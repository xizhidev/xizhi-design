'use client';

import DOMPurify from 'dompurify';
import { useEffect, useState } from 'react';

export function MarkdownMath({ source, display }: { source: string; display?: boolean }) {
  const [result, setResult] = useState<{ source: string; markup: string }>();
  useEffect(() => {
    let active = true;
    void import('katex').then(({ default: katex }) => {
      if (!active) return;
      const math = katex.renderToString(source, {
        displayMode: display,
        output: 'mathml',
        trust: false,
      });
      setResult({ source, markup: DOMPurify.sanitize(math, { USE_PROFILES: { mathMl: true } }) });
    }).catch(() => { /* Keep the source when the formula cannot be rendered. */ });
    return () => { active = false; };
  }, [source, display]);
  const child = result?.source === source && result.markup
    ? <span dangerouslySetInnerHTML={{ __html: result.markup }} />
    : <code>{source}</code>;
  return display ? <div className="my-3 overflow-x-auto">{child}</div> : child;
}

export function MarkdownDiagram({ source }: { source: string }) {
  const [result, setResult] = useState<{ source: string; markup: string }>();
  useEffect(() => {
    let active = true;
    void import('beautiful-mermaid').then(({ renderMermaidSVG }) => {
      if (!active) return;
      const svg = renderMermaidSVG(source, {
        bg: 'var(--background)',
        fg: 'var(--foreground)',
        transparent: true,
      });
      const markup = DOMPurify.sanitize(svg, {
        USE_PROFILES: { svg: true, svgFilters: true },
        FORBID_TAGS: ['style', 'foreignObject'],
      });
      setResult({ source, markup });
    }).catch(() => { /* Keep the source when the diagram cannot be rendered. */ });
    return () => { active = false; };
  }, [source]);
  return result?.source === source && result.markup
    ? <div data-slot="markdown-mermaid" className="overflow-x-auto rounded-b-xl border border-t-0 border-border/50 bg-muted/30 p-3" dangerouslySetInnerHTML={{ __html: result.markup }} />
    : <pre className="overflow-x-auto"><code>{source}</code></pre>;
}
