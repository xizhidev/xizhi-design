'use client';


import {
  type CodeHeaderProps,
  type MarkdownTextPrimitiveProps,
  memoizeMarkdownComponents,
} from '@assistant-ui/react-markdown';
import { useAuiState, type TextMessagePartProps } from '@assistant-ui/react';
import { Check, Copy, Eye, Maximize2, Upload, X } from 'lucide-react';
import {
  Component, Fragment, Suspense, createContext, lazy, memo, useContext, useEffect, useId, useMemo, useRef, useState,
  type ComponentPropsWithoutRef, type FC, type ReactNode,
} from 'react';
import { createPortal } from 'react-dom';
import DOMPurify from 'dompurify';
import type { Element } from 'hast';
import { toJsxRuntime, type Components } from 'hast-util-to-jsx-runtime';
import { jsx, jsxs } from 'react/jsx-runtime';
import { readMarkdownAst, type MarkdownAstCache, type MarkdownLinkTransform } from './markdown-ast.js';
import { scanMarkdownBlocks, type MarkdownBlock } from './markdown-blocks.js';
import { MarkdownDiagram, MarkdownMath } from './markdown-enhancements.js';
import { cn } from './cn.js';
import { InlineCitation, LinkPreview } from './content-elements.js';

export type MarkdownTextProps = Partial<TextMessagePartProps> & {
  components?: Parameters<typeof memoizeMarkdownComponents>[0];
  componentsByLanguage?: MarkdownTextPrimitiveProps["componentsByLanguage"];
  /** Rewrites Markdown anchor URLs before sanitization. Return undefined to remove the href. */
  transformLinkHref?: MarkdownLinkTransform;
  onPublishHtml?: (code: string) => void;
  /** Reports layout size without controlling the conversation viewport. */
  onHeightChange?: (height: number) => void;
  /** Skips offscreen layout for settled blocks and remembers their measured size. */
  virtualize?: boolean;
};

const HtmlPublishContext = createContext<((code: string) => void) | null>(null);

const isShallowEqual = (
  a: Record<string, unknown> | undefined,
  b: Record<string, unknown> | undefined,
) =>
  a !== undefined &&
  b !== undefined &&
  Object.keys(a).length === Object.keys(b).length &&
  Object.keys(b).every((key) => a[key] === b[key]);

const useShallowStable = <T extends Record<string, unknown> | undefined>(
  value: T,
): T => {
  const [stable, setStable] = useState(value);
  if (value !== stable && !isShallowEqual(stable, value)) {
    setStable(value);
    return value;
  }
  return stable;
};

const Shiki = lazy(() => import('./shiki-highlighter.js').then((module) => ({ default: module.SyntaxHighlighter })));

type BlockRenderOptions = {
  components: MarkdownComponents;
  languages: MarkdownTextProps['componentsByLanguage'];
  cancelled: boolean;
  idPrefix: string;
  transformLinkHref?: MarkdownLinkTransform;
};

function PlainSource({ raw }: { raw: string }) {
  return <pre className="whitespace-pre-wrap break-words">{raw}</pre>;
}

class BlockBoundary extends Component<{ raw: string; children: ReactNode }, { raw: string; failed: boolean }> {
  state = { raw: this.props.raw, failed: false };

  static getDerivedStateFromProps({ raw }: { raw: string }, state: { raw: string }) {
    return raw === state.raw ? null : { raw, failed: false };
  }

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? <PlainSource raw={this.props.raw} /> : this.props.children;
  }
}

function nodeText(node: Element) {
  return node.children.map((child) => child.type === 'text' ? child.value : '').join('');
}

function hasClosingFence(node: Element, raw: string) {
  const position = node.position;
  if (!position || position.start.offset === undefined) return true;
  const original = raw.slice(position.start.offset, position.end.offset);
  const marker = /^ *(\x60{3,}|~{3,}|\${2,})/.exec(original)?.[1];
  if (!marker) return true;
  const lines = original.trimEnd().split(/\r?\n|\r/);
  // The last line can be in a quote or list container.
  const last = lines.at(-1)?.replace(/^[\s>]+/, '').trimEnd();
  return lines.length > 1 && !!last?.startsWith(marker) && [...last].every((character) => character === marker[0]);
}

function BlockContent({ block, cache, options }: {
  block: MarkdownBlock;
  cache?: MarkdownAstCache;
  options: BlockRenderOptions;
}) {
  const tree = readMarkdownAst(block, cache, options.idPrefix, options.transformLinkHref);
  const {
    SyntaxHighlighter,
    CodeHeader: HeaderOverride,
    pre: PreOverride,
    code: CodeOverride,
    ...elements
  } = options.components;
  const DefaultPre = PreOverride ?? defaultComponents.pre;
  const DefaultCode = CodeOverride ?? defaultComponents.code;
  const DefaultHeader = HeaderOverride ?? CodeHeader;
  const canEnhance = block.closed && !options.cancelled;
  const components: Partial<Components> = {
    ...elements as Partial<Components>,
    code({ node, className, children, ...props }: ComponentPropsWithoutRef<'code'> & { node?: Element }) {
      const math = className?.split(/\s+/).includes('math-inline');
      if (math && node) {
        const source = nodeText(node);
        return canEnhance ? <MarkdownMath source={source} /> : <code>{'$' + source + '$'}</code>;
      }
      return <DefaultCode {...props} className={className}>{children}</DefaultCode>;
    },
    pre({ node, children, ...props }: ComponentPropsWithoutRef<'pre'> & { node?: Element }) {
      const codeNode = node?.children.find((child): child is Element =>
        child.type === 'element' && child.tagName === 'code');
      if (!node || !codeNode) return <DefaultPre {...props}>{children}</DefaultPre>;

      const classes = Array.isArray(codeNode.properties.className) ? codeNode.properties.className.map(String) : [];
      const language = classes.find((name) => name.startsWith('language-'))?.slice(9) ?? '';
      const source = nodeText(codeNode);
      const closed = canEnhance && hasClosingFence(node, block.raw);
      if (classes.includes('math-display')) {
        return closed ? <MarkdownMath source={source.trimEnd()} display /> : <PlainSource raw={source} />;
      }

      const plain = <DefaultPre {...props}><DefaultCode className={classes.join(' ')}>{source}</DefaultCode></DefaultPre>;
      if (!closed) return plain;
      const languageComponents = Object.hasOwn(options.languages ?? {}, language) ? options.languages?.[language] : undefined;
      const Header = languageComponents?.CodeHeader ?? DefaultHeader;
      const CustomHighlight = languageComponents?.SyntaxHighlighter ?? SyntaxHighlighter;
      let content = plain;
      if (CustomHighlight) {
        content = <CustomHighlight language={language} code={source} node={codeNode} components={{ Pre: DefaultPre, Code: DefaultCode }} />;
      } else if (language.toLowerCase() === 'mermaid') {
        content = <MarkdownDiagram source={source} />;
      } else if (language && !/^html?$/i.test(language) && language.toLowerCase() !== 'text') {
        content = <Suspense fallback={plain}><Shiki language={language} code={source} /></Suspense>;
      }
      return <><Header language={language} code={source} node={codeNode} />{content}</>;
    },
  };
  return tree.children.map((node, index) => {
    if (node.type === 'text') return node.value;
    const start = node.position?.start.offset;
    const end = node.position?.end.offset;
    const source = start === undefined || end === undefined ? block.raw : block.raw.slice(start, end);
    return (
      <BlockBoundary key={index} raw={source}>
        <RenderMarkdownNode node={node} components={components} />
      </BlockBoundary>
    );
  });
}

function RenderMarkdownNode({ node, components }: { node: import('hast').RootContent; components: Partial<Components> }) {
  return toJsxRuntime({ type: 'root', children: [node] }, {
    Fragment, jsx, jsxs, components, passNode: true, passKeys: true,
  });
}

type MarkdownBlockViewProps = { block: MarkdownBlock; options: BlockRenderOptions; cache?: MarkdownAstCache; virtual?: boolean };

function BlockView({ block, options, cache, virtual }: MarkdownBlockViewProps) {
  return (
    <div data-slot="markdown-block" data-closed={block.closed} data-virtual={virtual || undefined}
      className={virtual ? '[content-visibility:auto] [contain-intrinsic-block-size:auto_3rem]' : undefined}>
      <BlockBoundary raw={block.raw}>
        <BlockContent block={block} options={options} cache={cache} />
      </BlockBoundary>
    </div>
  );
}

const StaticBlock = memo(BlockView, (previous, next) =>
  previous.block.hash === next.block.hash && previous.block.raw === next.block.raw &&
  previous.options === next.options && previous.virtual === next.virtual && previous.cache === next.cache);

const MarkdownTextImpl: FC<MarkdownTextProps> = ({
  text: suppliedText,
  status: suppliedStatus,
  components,
  componentsByLanguage,
  onPublishHtml,
  transformLinkHref,
  onHeightChange,
  virtualize = false,
}) => {
  const part = useAuiState(state => state.optional.part);
  const messageId = useAuiState(state => state.optional.message?.id);
  const messageStatus = useAuiState(state => state.optional.message?.status);
  const text = suppliedText ?? (part?.type === 'text' || part?.type === 'reasoning' ? part.text : '');
  const status = suppliedStatus ?? part?.status ?? messageStatus;
  const streaming = status?.type === 'running';
  const cancelled = (status?.type === 'incomplete' && status.reason === 'cancelled') ||
    (messageStatus?.type === 'incomplete' && messageStatus.reason === 'cancelled');
  const cache = useMemo<MarkdownAstCache | undefined>(() => cancelled ? undefined : new Map(), [cancelled, messageId, transformLinkHref]);
  const stableComponents = useShallowStable(components);
  const stableLanguages = useShallowStable(componentsByLanguage);
  const idPrefix = useId() + '-';
  const options = useMemo(() => ({
    components: stableComponents ? { ...defaultComponents, ...memoizeMarkdownComponents(stableComponents) } : defaultComponents,
    languages: stableLanguages,
    cancelled,
    idPrefix,
    transformLinkHref,
  }), [stableComponents, stableLanguages, cancelled, idPrefix, transformLinkHref]);
  const blocks = useMemo(() => scanMarkdownBlocks(text, !streaming && !cancelled), [text, streaming, cancelled]);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!cache) return;
    const current = new Set(blocks.filter((block) => block.closed).map((block) => block.hash));
    for (const hash of cache.keys()) if (!current.has(hash)) cache.delete(hash);
  }, [blocks, cache]);

  useEffect(() => {
    const element = root.current;
    if (!element || !onHeightChange) return;
    let lastHeight: number | undefined;
    const report = () => {
      const height = element.getBoundingClientRect().height;
      if (height === lastHeight) return;
      lastHeight = height;
      onHeightChange(height);
    };
    report();
    if (typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(report);
    observer.observe(element);
    return () => observer.disconnect();
  }, [onHeightChange]);

  return (
    <HtmlPublishContext.Provider value={onPublishHtml ?? null}>
      <div ref={root} data-status={status?.type ?? 'complete'} className="aui-md space-y-3">
        {blocks.map((block) => {
          const Block = block.closed ? StaticBlock : BlockView;
          return <Block key={block.start} block={block} options={options} cache={cache}
            virtual={virtualize && !streaming && block.closed} />;
        })}
      </div>
    </HtmlPublishContext.Provider>
  );
};

export const MarkdownText = memo(MarkdownTextImpl);

function useCopyToClipboard() {
  const [isCopied, setIsCopied] = useState(false);
  const copyToClipboard = (value: string) => {
    if (!navigator.clipboard) return;
    void navigator.clipboard.writeText(value).then(() => {
      setIsCopied(true);
      window.setTimeout(() => setIsCopied(false), 3000);
    });
  };
  return { isCopied, copyToClipboard };
}

function sanitizePreviewHtml(code: string) {
  return DOMPurify.sanitize(code, {
    USE_PROFILES: { html: true },
    FORBID_TAGS: ['iframe', 'form', 'script'],
  });
}

function HtmlPreviewFrame({ code, title }: { code: string; title: string }) {
  const safeHtml = useMemo(() => sanitizePreviewHtml(code), [code]);
  return <iframe className="aui-html-preview" title={title} sandbox="" referrerPolicy="no-referrer" srcDoc={safeHtml} />;
}

const CodeHeader: FC<CodeHeaderProps> = ({ language, code }) => {
  const { isCopied, copyToClipboard } = useCopyToClipboard();
  const publishHtml = useContext(HtmlPublishContext);
  const [preview, setPreview] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const isHtml = language?.toLowerCase() === 'html' || language?.toLowerCase() === 'htm';
  const canPreview = isHtml && code.trim().length > 0;
  const onCopy = () => {
    if (!code || isCopied) return;
    copyToClipboard(code);
  };
  useEffect(() => {
    if (!fullscreen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setFullscreen(false);
    };
    document.addEventListener('keydown', onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = previous;
    };
  }, [fullscreen]);

  const header = (
    <div className="aui-code-header-root mt-3 flex items-center justify-between rounded-t-xl border border-b-0 px-3.5 py-1.5 text-xs">
      <span className="aui-code-header-language font-medium lowercase">
        {language}
      </span>
      <div className="aui-code-header-actions">
        {canPreview && <>
          <button type="button" aria-label="预览" aria-pressed={preview} onClick={() => setPreview(value => !value)} className="flex size-6 items-center justify-center rounded-md">
            <Eye className="size-3.5" />
          </button>
          <button type="button" aria-label="全屏" onClick={() => setFullscreen(true)} className="flex size-6 items-center justify-center rounded-md">
            <Maximize2 className="size-3.5" />
          </button>
          {publishHtml && <button type="button" aria-label="发布" onClick={() => publishHtml(sanitizePreviewHtml(code))} className="flex size-6 items-center justify-center rounded-md">
            <Upload className="size-3.5" />
          </button>}
        </>}
        <button type="button" aria-label="Copy" onClick={onCopy} className="flex size-6 items-center justify-center rounded-md">
          {isCopied ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
        </button>
      </div>
    </div>
  );
  if (!isHtml) return header;
  return (
    <div className={cn('aui-html-block', preview && 'is-preview')}>
      {header}
      {canPreview && preview && <HtmlPreviewFrame code={code} title="HTML 预览" />}
      {canPreview && fullscreen && createPortal(
        <div className="aui-html-fullscreen" role="dialog" aria-modal="true" aria-label="HTML 全屏预览">
          <div className="aui-html-fullscreen-bar">
            <span>html</span>
            <button type="button" aria-label="退出全屏" onClick={() => setFullscreen(false)}>
              <X className="size-4" />
            </button>
          </div>
          <HtmlPreviewFrame code={code} title="HTML 全屏预览" />
        </div>,
        document.body,
      )}
    </div>
  );
};

type MarkdownComponents = NonNullable<Parameters<typeof memoizeMarkdownComponents>[0]>;
const defaultComponents = memoizeMarkdownComponents({
  h1: ({ className, ...props }) => (
    <h1
      className={cn(
        "aui-md-h1 mt-5 mb-2 scroll-m-20 text-xl font-semibold first:mt-0 last:mb-0",
        className,
      )}
      {...props}
    />
  ),
  h2: ({ className, ...props }) => (
    <h2
      className={cn(
        "aui-md-h2 mt-5 mb-2 scroll-m-20 text-lg font-semibold first:mt-0 last:mb-0",
        className,
      )}
      {...props}
    />
  ),
  h3: ({ className, ...props }) => (
    <h3
      className={cn(
        "aui-md-h3 mt-4 mb-1.5 scroll-m-20 text-base font-semibold first:mt-0 last:mb-0",
        className,
      )}
      {...props}
    />
  ),
  h4: ({ className, ...props }) => (
    <h4
      className={cn(
        "aui-md-h4 mt-3.5 mb-1 scroll-m-20 text-base font-medium first:mt-0 last:mb-0",
        className,
      )}
      {...props}
    />
  ),
  h5: ({ className, ...props }) => (
    <h5
      className={cn(
        "aui-md-h5 mt-3 mb-1 text-sm font-semibold first:mt-0 last:mb-0",
        className,
      )}
      {...props}
    />
  ),
  h6: ({ className, ...props }) => (
    <h6
      className={cn(
        "aui-md-h6 mt-3 mb-1 text-sm font-medium first:mt-0 last:mb-0",
        className,
      )}
      {...props}
    />
  ),
  p: ({ className, ...props }) => (
    <p
      className={cn(
        "aui-md-p my-3 leading-relaxed first:mt-0 last:mb-0",
        className,
      )}
      {...props}
    />
  ),
  a: ({ className, href, children, ...props }) => {
    const label = typeof children === 'string' ? children : Array.isArray(children) && children.every(child => typeof child === 'string') ? children.join('') : '';
    if (href && label === href) return <LinkPreview url={href} title={href} />;
    const marker = label.replace(/^\[|\]$/g, '');
    if (href && /^\d+$/.test(marker) && !Object.hasOwn(props, 'data-footnote-ref')) {
      return <InlineCitation index={Number(marker)} href={href} title={label} />;
    }
    return (
      <a
        className={cn(
          "aui-md-a text-primary hover:text-primary/80 underline underline-offset-2",
          className,
        )}
        href={href}
        {...props}
      >
        {children}
      </a>
    );
  },
  blockquote: ({ className, ...props }) => (
    <blockquote
      className={cn(
        "aui-md-blockquote border-muted-foreground/30 text-muted-foreground my-3 border-s-2 ps-4",
        className,
      )}
      {...props}
    />
  ),
  ul: ({ className, ...props }) => (
    <ul
      className={cn(
        "aui-md-ul marker:text-muted-foreground my-3 ms-5 list-disc [&>li]:mt-1",
        className,
      )}
      {...props}
    />
  ),
  ol: ({ className, ...props }) => (
    <ol
      className={cn(
        "aui-md-ol marker:text-muted-foreground my-3 ms-5 list-decimal [&>li]:mt-1",
        className,
      )}
      {...props}
    />
  ),
  hr: ({ className, ...props }) => (
    <hr
      className={cn("aui-md-hr border-muted-foreground/20 my-3", className)}
      {...props}
    />
  ),
  table: ({ className, ...props }) => (
    <div className="aui-md-table-wrapper my-3 overflow-x-auto">
      <table
        className={cn(
          "aui-md-table w-full border-separate border-spacing-0",
          className,
        )}
        {...props}
      />
    </div>
  ),
  th: ({ className, ...props }) => (
    <th
      className={cn(
        "aui-md-th bg-muted px-3 py-1.5 text-start font-medium first:rounded-ss-lg last:rounded-se-lg [[align=center]]:text-center [[align=right]]:text-right",
        className,
      )}
      {...props}
    />
  ),
  td: ({ className, ...props }) => (
    <td
      className={cn(
        "aui-md-td border-muted-foreground/20 border-s border-b px-3 py-1.5 text-start last:border-e [[align=center]]:text-center [[align=right]]:text-right",
        className,
      )}
      {...props}
    />
  ),
  tr: ({ className, ...props }) => (
    <tr
      className={cn(
        "aui-md-tr m-0 border-b p-0 first:border-t [&:last-child>td:first-child]:rounded-es-lg [&:last-child>td:last-child]:rounded-ee-lg",
        className,
      )}
      {...props}
    />
  ),
  li: ({ className, ...props }) => (
    <li className={cn("aui-md-li leading-relaxed", className)} {...props} />
  ),
  strong: ({ className, ...props }) => (
    <strong
      className={cn("aui-md-strong font-semibold", className)}
      {...props}
    />
  ),
  sup: ({ className, ...props }) => (
    <sup
      className={cn("aui-md-sup [&>a]:text-xs [&>a]:no-underline", className)}
      {...props}
    />
  ),
  pre: ({ className, ...props }) => (
    <pre
      className={cn(
        "aui-md-pre border-border/50 bg-muted/30 overflow-x-auto rounded-t-none rounded-b-xl border border-t-0 p-3.5 text-[13px] leading-relaxed",
        className,
      )}
      {...props}
    />
  ),
  code: function Code({ className, ...props }) {
    return (
      <code
        className={cn(
          !className?.includes("language-") &&
            "aui-md-inline-code bg-muted rounded-md px-1.5 py-0.5 font-mono text-[0.85em]",
          className,
        )}
        {...props}
      />
    );
  },
  CodeHeader,
}) as unknown as MarkdownComponents & Required<Pick<MarkdownComponents, 'pre' | 'code'>>;
