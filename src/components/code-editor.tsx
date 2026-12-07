'use client';

import { useRef, type ComponentProps } from 'react';
import { PrismLight } from 'react-syntax-highlighter';
import bash from 'react-syntax-highlighter/dist/esm/languages/prism/bash.js';
import javascript from 'react-syntax-highlighter/dist/esm/languages/prism/javascript.js';
import json from 'react-syntax-highlighter/dist/esm/languages/prism/json.js';
import python from 'react-syntax-highlighter/dist/esm/languages/prism/python.js';
import typescript from 'react-syntax-highlighter/dist/esm/languages/prism/typescript.js';
import yaml from 'react-syntax-highlighter/dist/esm/languages/prism/yaml.js';

import { cn } from '../lib/cn.js';

const grammars = { bash, javascript, json, python, typescript, yaml };
for (const [language, grammar] of Object.entries(grammars)) {
  PrismLight.registerLanguage(language, grammar);
}

export type CodeEditorLanguage = keyof typeof grammars | 'text';

export interface CodeEditorProps extends Omit<
  ComponentProps<'textarea'>,
  'children' | 'className' | 'defaultValue' | 'value' | 'wrap'
> {
  value: string;
  language?: CodeEditorLanguage;
  className?: string;
  onValueChange?: (value: string) => void;
}

const typography = 'm-0 whitespace-pre px-3 py-2 font-mono text-sm leading-6 tracking-normal [font-variant-ligatures:none] [tab-size:4]';

export function CodeEditor({
  value,
  language = 'text',
  className,
  onValueChange,
  onChange,
  onScroll,
  rows = 8,
  spellCheck = false,
  ...props
}: CodeEditorProps) {
  const mirror = useRef<HTMLDivElement>(null);
  const source = value.replace(/\r\n?/g, '\n');

  return (
    <div
      data-slot="code-editor"
      className={cn(
        'relative min-w-0 rounded-md border border-input bg-background text-foreground focus-within:border-ring focus-within:ring-2 focus-within:ring-ring/40 has-[:disabled]:opacity-50 has-[[aria-invalid=true]]:border-destructive',
        className,
      )}
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden forced-colors:hidden">
        <div ref={mirror}>
          <PrismLight
            language={language}
            useInlineStyles={false}
            className={cn(
              typography,
              '[&_.token.comment]:text-muted-foreground [&_.token.property]:text-blue-700 [&_.token.key]:text-blue-700 [&_.token.string]:text-emerald-700 [&_.token.number]:text-amber-700 [&_.token.boolean]:text-amber-700 [&_.token.keyword]:text-violet-700 [&_.token.function]:text-blue-700',
              'dark:[&_.token.property]:text-blue-300 dark:[&_.token.key]:text-blue-300 dark:[&_.token.string]:text-emerald-300 dark:[&_.token.number]:text-amber-300 dark:[&_.token.boolean]:text-amber-300 dark:[&_.token.keyword]:text-violet-300 dark:[&_.token.function]:text-blue-300',
            )}
            codeTagProps={{ className: 'font-inherit' }}
          >
            {source.endsWith('\n') ? source + ' ' : source}
          </PrismLight>
        </div>
      </div>
      <textarea
        {...props}
        data-slot="code-editor-input"
        rows={rows}
        value={source}
        wrap="off"
        spellCheck={spellCheck}
        className={cn(
          typography,
          'relative block w-full resize-y overflow-auto rounded-[inherit] border-0 bg-transparent text-transparent caret-foreground outline-none placeholder:text-muted-foreground selection:bg-primary/20 disabled:cursor-not-allowed forced-colors:text-[CanvasText] forced-colors:caret-[CanvasText]',
        )}
        onChange={(event) => {
          onChange?.(event);
          onValueChange?.(event.currentTarget.value);
        }}
        onScroll={(event) => {
          const { scrollLeft, scrollTop } = event.currentTarget;
          if (mirror.current) mirror.current.style.transform = `translate(${-scrollLeft}px, ${-scrollTop}px)`;
          onScroll?.(event);
        }}
      />
    </div>
  );
}
