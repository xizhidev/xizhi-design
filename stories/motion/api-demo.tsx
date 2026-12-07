import { useLayoutEffect, useRef, useState } from 'react';
import { Button } from '../../src/index.js';

export type Setup = (stage: HTMLDivElement) => void | (() => void);

export function ApiDemo({ setup }: { setup: Setup }) {
  const [cycle, setCycle] = useState(0);
  return (
    <div className="grid w-80 max-w-full gap-3">
      <Stage key={cycle} setup={setup} />
      <Button variant="outline" onClick={() => setCycle((current) => current + 1)}>重新播放</Button>
    </div>
  );
}

function Stage({ setup }: { setup: Setup }) {
  const ref = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    if (ref.current) return setup(ref.current);
  }, [setup]);

  return (
    <div ref={ref} className="grid min-h-24 content-center gap-2 overflow-hidden rounded-lg border border-border bg-card p-4">
      <div data-demo="a" className="size-7 rounded-lg bg-primary" />
      <div data-demo="b" className="size-7 rounded-full bg-primary/60" />
      <output data-demo="output" className="text-sm text-muted-foreground" />
    </div>
  );
}
