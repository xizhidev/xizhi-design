'use client';


import {
  type CodeHeaderProps,
  MarkdownTextPrimitive,
  type MarkdownTextPrimitiveProps,
  memoizeMarkdownComponents,
  useIsMarkdownCodeBlock,
} from '@assistant-ui/react-markdown';
import { useAuiState, type TextMessagePartProps } from '@assistant-ui/react';
import { Check, Copy, Eye, Maximize2, Upload, X } from 'lucide-react';
import { type FC, memo, useEffect, useMemo, useState, createContext, useContext } from 'react';
import { createPortal } from 'react-dom';
import remend from 'remend';
import remarkGfm from 'remark-gfm';
import { cn } from './cn.js';
import { InlineCitation, LinkPreview } from './content-elements.js';

type MarkdownTextProps = Partial<TextMessagePartProps> & {
  components?: Parameters<typeof memoizeMarkdownComponents>[0];
  componentsByLanguage?: MarkdownTextPrimitiveProps["componentsByLanguage"];
  onPublishHtml?: (code: string) => void;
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

const MarkdownTextImpl: FC<MarkdownTextProps> = ({
  components,
  componentsByLanguage,
  onPublishHtml,
}) => {
  const stableComponents = useShallowStable(components);
  const stableComponentsByLanguage = useShallowStable(componentsByLanguage);
  const markdownComponents = useMemo(() => {
    if (!stableComponents) return defaultComponents;
    return {
      ...defaultComponents,
      ...memoizeMarkdownComponents(stableComponents),
    };
  }, [stableComponents]);

  return (
    <HtmlPublishContext.Provider value={onPublishHtml ?? null}>
      <MarkdownTextPrimitive
        remarkPlugins={[remarkGfm]}
        className="aui-md"
        components={markdownComponents}
        componentsByLanguage={stableComponentsByLanguage}
        preprocess={completeMarkdown}
        smooth={false}
      />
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

function completeMarkdown(text: string) {
  const completed = remend(text);
  const fences = completed.match(/```/g)?.length ?? 0;
  return fences % 2 === 1 ? `${completed}\n\`\`\`` : completed;
}

function HtmlPreviewFrame({ code, title }: { code: string; title: string }) {
  return <iframe className="aui-html-preview" title={title} sandbox="allow-scripts" referrerPolicy="no-referrer" srcDoc={code} />;
}

const CodeHeader: FC<CodeHeaderProps> = ({ language, code }) => {
  const { isCopied, copyToClipboard } = useCopyToClipboard();
  const streaming = useAuiState(state => state.optional.part?.status?.type === 'running' || state.optional.message?.status?.type === 'running');
  const publishHtml = useContext(HtmlPublishContext);
  const [preview, setPreview] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const isHtml = language?.toLowerCase() === 'html' || language?.toLowerCase() === 'htm';
  const canPreview = isHtml && !streaming && code.trim().length > 0;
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
          {publishHtml && <button type="button" aria-label="发布" onClick={() => publishHtml(code)} className="flex size-6 items-center justify-center rounded-md">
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
    if (href && /^\d+$/.test(marker)) return <InlineCitation index={Number(marker)} href={href} title={label} />;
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
    const isCodeBlock = useIsMarkdownCodeBlock();
    return (
      <code
        className={cn(
          !isCodeBlock &&
            "aui-md-inline-code bg-muted rounded-md px-1.5 py-0.5 font-mono text-[0.85em]",
          className,
        )}
        {...props}
      />
    );
  },
  CodeHeader,
});
