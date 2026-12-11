'use client';

import { forwardRef, type ComponentPropsWithoutRef } from 'react';
import { cn } from '../lib/cn.js';

export type McpAppFrameProps = Omit<ComponentPropsWithoutRef<'iframe'>,
  'src' | 'srcDoc' | 'sandbox' | 'allow' | 'title' | 'referrerPolicy'
> & {
  title: string;
} & (
  | { sandboxUrl: string; sandboxDocument?: never; appUrl?: never }
  | { sandboxDocument: string; sandboxUrl?: never; appUrl?: never }
  | { appUrl: string; sandboxUrl?: never; sandboxDocument?: never }
);

function createUrlSandbox(appUrl: string) {
  const url = new URL(appUrl);
  if (url.protocol !== 'https:' || url.username || url.password) {
    throw new TypeError('McpAppFrame appUrl must be an HTTPS URL without credentials.');
  }
  const src = url.href.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');
  return `<!doctype html><meta charset="utf-8">
<style>html,body,iframe{margin:0;width:100%;height:100%;border:0;display:block}</style>
<iframe title="Embedded application" sandbox="allow-scripts allow-forms" referrerpolicy="no-referrer" src="${src}"></iframe>`;
}

/** Renders a sandbox proxy, or creates a nested iframe for an HTTPS application URL. */
export const McpAppFrame = forwardRef<HTMLIFrameElement, McpAppFrameProps>(function McpAppFrame(
  { title, sandboxUrl, sandboxDocument, appUrl, className, ...props },
  ref,
) {
  return (
    <iframe
      {...props}
      ref={ref}
      title={title}
      src={sandboxUrl}
      srcDoc={appUrl === undefined ? sandboxDocument : createUrlSandbox(appUrl)}
      sandbox="allow-scripts allow-forms"
      referrerPolicy="no-referrer"
      data-slot="mcp-app-frame"
      className={cn('block w-full border-0 bg-background', className)}
    />
  );
});
