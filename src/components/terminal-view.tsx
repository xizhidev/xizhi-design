"use client";

import { useEffect, useRef, type ComponentPropsWithoutRef } from 'react';
import type { ITheme } from '@xterm/xterm';

export type TerminalViewProps = Omit<ComponentPropsWithoutRef<'div'>, 'children'> & {
  active?: boolean;
  /** Output to replay when a session mounts. Use a React key to switch sessions. */
  initialOutput?: string;
  subscribeOutput?: (write: (data: string) => void) => () => void;
  onData?: (data: string) => void;
  onResize?: (size: { cols: number; rows: number }) => void;
  theme?: ITheme;
};

function readTheme(host: HTMLDivElement): ITheme {
  const probe = document.createElement('span');
  probe.hidden = true;
  host.appendChild(probe);
  const read = (token: string, fallback: string) => {
    probe.style.color = `var(${token}, ${fallback})`;
    return getComputedStyle(probe).color;
  };
  const background = read('--terminal-bg', '#1a1a18');
  const theme = {
    background,
    foreground: read('--terminal-fg', '#e8e5de'),
    cursor: read('--terminal-cursor', '#e8e5de'),
    cursorAccent: background,
    selectionBackground: read('--terminal-selection', 'rgba(127, 127, 127, 0.3)'),
  };
  probe.remove();
  return theme;
}

export function TerminalView({
  active = true,
  initialOutput = '',
  subscribeOutput,
  onData,
  onResize,
  theme,
  className,
  ...props
}: TerminalViewProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const options = useRef({ active, onData, onResize, theme });
  const refresh = useRef<() => void>(undefined);
  const replay = useRef(initialOutput);

  useEffect(() => {
    options.current = { active, onData, onResize, theme };
  }, [active, onData, onResize, theme]);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    let disposed = false;
    let disposeTerminal: (() => void) | undefined;
    let write = (data: string) => { pending.push(data); };
    const pending: string[] = [];
    const unsubscribe = subscribeOutput?.((data) => write(data));

    void Promise.all([import('@xterm/xterm'), import('@xterm/addon-fit')]).then(
      ([{ Terminal }, { FitAddon }]) => {
        if (disposed) return;

        const terminal = new Terminal({
          cursorBlink: true,
          fontFamily: 'ui-monospace, Menlo, Consolas, monospace',
          fontSize: 13,
          theme: options.current.theme ?? readTheme(host),
        });
        const fitAddon = new FitAddon();
        terminal.loadAddon(fitAddon);
        terminal.open(host);
        terminal.write(replay.current);
        for (const data of pending) terminal.write(data);
        pending.length = 0;
        write = (data) => terminal.write(data);

        const input = terminal.onData((data) => {
          if (options.current.active) options.current.onData?.(data);
        });
        let lastSize: { cols: number; rows: number } | undefined;
        const fit = () => {
          if (!options.current.active || !host.clientWidth || !host.clientHeight) return;
          fitAddon.fit();
          const { cols, rows } = terminal;
          if (lastSize?.cols === cols && lastSize.rows === rows) return;
          lastSize = { cols, rows };
          options.current.onResize?.(lastSize);
        };
        const applyTheme = () => {
          terminal.options.theme = options.current.theme ?? readTheme(host);
        };
        refresh.current = () => {
          applyTheme();
          fit();
        };

        const resizeObserver = new ResizeObserver(fit);
        resizeObserver.observe(host);
        const themeObserver = new MutationObserver(applyTheme);
        // Theme providers may scope tokens to an ancestor instead of the root.
        for (let element: HTMLElement | null = host; element; element = element.parentElement) {
          themeObserver.observe(element, { attributes: true, attributeFilter: ['class', 'data-theme', 'style'] });
        }
        fit();

        disposeTerminal = () => {
          resizeObserver.disconnect();
          themeObserver.disconnect();
          input.dispose();
          terminal.dispose();
          refresh.current = undefined;
        };
      },
    );

    return () => {
      disposed = true;
      unsubscribe?.();
      disposeTerminal?.();
    };
  }, [subscribeOutput]);

  useEffect(() => {
    refresh.current?.();
  }, [active, theme]);

  return (
    <div
      {...props}
      ref={hostRef}
      inert={!active ? true : undefined}
      aria-hidden={!active ? true : undefined}
      className={['yu-terminal-view', className].filter(Boolean).join(' ')}
    />
  );
}
