'use client';

import { useEffect, useRef, useState, type ComponentProps } from 'react';
import type { editor } from 'monaco-editor';
import { cn } from '../lib/cn.js';

export type CodeEditorLanguage = 'bash' | 'javascript' | 'json' | 'python' | 'typescript' | 'yaml' | 'text';

export interface CodeEditorProps extends Omit<ComponentProps<'div'>, 'children' | 'onChange'> {
  value: string;
  language?: CodeEditorLanguage;
  rows?: number;
  readOnly?: boolean;
  disabled?: boolean;
  name?: string;
  form?: string;
  placeholder?: string;
  autoFocus?: boolean;
  onValueChange?: (value: string) => void;
}

const languages = { bash: 'shell', text: 'plaintext' } as const;
const monacoLanguage = (language: CodeEditorLanguage) =>
  language === 'bash' || language === 'text' ? languages[language] : language;
const lineHeight = 22;

async function loadMonaco() {
  const { getWorker } = await import('../code-editor-workers.js');
  // Respect worker configuration installed by a host application.
  (globalThis as typeof globalThis & { MonacoEnvironment?: { getWorker: typeof getWorker } }).MonacoEnvironment ??= { getWorker };
  return import('monaco-editor');
}

export function CodeEditor({
  value,
  language = 'text',
  rows = 8,
  readOnly = false,
  disabled = false,
  className,
  name,
  form,
  placeholder,
  autoFocus = false,
  onValueChange,
  'aria-label': ariaLabel,
  'aria-describedby': ariaDescribedBy,
  'aria-invalid': ariaInvalid,
  ...props
}: CodeEditorProps) {
  const container = useRef<HTMLDivElement>(null);
  const synchronizing = useRef(false);
  const latest = useRef({ value, language, readOnly, disabled, placeholder, ariaLabel, autoFocus, onValueChange });
  latest.current = { value, language, readOnly, disabled, placeholder, ariaLabel, autoFocus, onValueChange };
  const [instance, setInstance] = useState<{
    view: editor.IStandaloneCodeEditor;
    api: typeof editor;
  }>();
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const element = container.current;
    if (!element) return;
    let disposed = false;
    let view: editor.IStandaloneCodeEditor | undefined;
    let model: editor.ITextModel | undefined;
    let changes: { dispose(): void } | undefined;
    let themeObserver: MutationObserver | undefined;

    void loadMonaco().then(({ editor: api }) => {
      if (disposed) return;
      const initial = latest.current;
      const textModel = api.createModel(initial.value, monacoLanguage(initial.language));
      model = textModel;
      const theme = () => element.closest('.dark') ? 'vs-dark' : 'vs';
      view = api.create(element, {
        model,
        theme: theme(),
        automaticLayout: true,
        ariaLabel: initial.ariaLabel ?? '代码编辑器',
        readOnly: initial.readOnly || initial.disabled,
        domReadOnly: initial.readOnly || initial.disabled,
        placeholder: initial.placeholder,
        fontSize: 13,
        lineHeight,
        padding: { top: 8, bottom: 8 },
        minimap: { enabled: false },
        scrollBeyondLastLine: false,
        tabSize: 2,
      });
      changes = view.onDidChangeModelContent(() => {
        if (!synchronizing.current) latest.current.onValueChange?.(textModel.getValue());
      });
      themeObserver = new MutationObserver(() => api.setTheme(theme()));
      for (let ancestor: HTMLElement | null = element; ancestor; ancestor = ancestor.parentElement) {
        themeObserver.observe(ancestor, { attributes: true, attributeFilter: ['class'] });
      }
      if (initial.autoFocus && !initial.disabled) view.focus();
      setInstance({ view, api });
    }).catch(() => {
      if (!disposed) setFailed(true);
    });

    return () => {
      disposed = true;
      themeObserver?.disconnect();
      changes?.dispose();
      view?.dispose();
      model?.dispose();
    };
  }, []);

  useEffect(() => {
    const model = instance?.view.getModel();
    if (!model) return;
    const next = value.replace(/\r\n?/g, '\n');
    if (model.getValue().replace(/\r\n?/g, '\n') === next) return;
    synchronizing.current = true;
    try {
      model.setValue(next);
    } finally {
      synchronizing.current = false;
    }
  }, [instance, value]);

  useEffect(() => {
    const model = instance?.view.getModel();
    if (instance && model) instance.api.setModelLanguage(model, monacoLanguage(language));
  }, [instance, language]);

  useEffect(() => {
    instance?.view.updateOptions({
      ariaLabel: ariaLabel ?? '代码编辑器',
      placeholder: placeholder ?? '',
      readOnly: readOnly || disabled,
      domReadOnly: readOnly || disabled,
    });

    if (container.current) container.current.inert = disabled;
    const input = instance?.view.getDomNode()?.querySelector('[role="textbox"]');
    if (ariaDescribedBy) input?.setAttribute('aria-describedby', ariaDescribedBy);
    else input?.removeAttribute('aria-describedby');
    if (ariaInvalid !== undefined) input?.setAttribute('aria-invalid', String(ariaInvalid));
    else input?.removeAttribute('aria-invalid');
  }, [instance, ariaLabel, ariaDescribedBy, ariaInvalid, placeholder, readOnly, disabled]);

  return (
    <div
      {...props}
      data-slot="code-editor"
      aria-invalid={ariaInvalid}
      className={cn(
        'relative min-w-0 overflow-hidden rounded-md border border-input bg-background text-foreground focus-within:border-ring aria-invalid:border-destructive',
        disabled && 'opacity-50',
        className,
      )}
    >
      {name && <input type="hidden" name={name} form={form} value={value} disabled={disabled} />}
      <div ref={container} style={{ height: Math.max(1, rows) * lineHeight + 16 }} />
      {!instance && (
        <p role={failed ? 'alert' : 'status'} className="pointer-events-none absolute inset-x-0 top-0 px-3 py-2 text-sm text-muted-foreground">
          {failed ? '代码编辑器加载失败。' : '正在加载代码编辑器…'}
        </p>
      )}
    </div>
  );
}
