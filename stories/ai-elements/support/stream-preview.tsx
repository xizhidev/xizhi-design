import { useEffect, useState, type ReactNode } from 'react';

export function StreamPreview({ steps, interval = 560, children }: {
  steps: number;
  interval?: number;
  children: (step: number, playing: boolean, cycle: number) => ReactNode;
}) {
  const [cycle, setCycle] = useState(0);
  const [step, setStep] = useState(0);
  const playing = step < steps;

  useEffect(() => {
    if (!playing) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setStep(steps);
      return;
    }
    const timer = window.setTimeout(() => setStep((current) => current + 1), interval);
    return () => window.clearTimeout(timer);
  }, [interval, playing, step, steps, cycle]);

  return (
    <div className="grid w-full min-w-0 max-w-lg gap-3">
      <div key={cycle} className="grid min-h-40 min-w-0 grid-cols-[minmax(0,1fr)] items-start justify-items-start">
        {children(step, playing, cycle)}
      </div>
      <button type="button" className="w-fit rounded-lg border border-border px-3 py-1.5 text-sm hover:bg-muted"
        onClick={() => { setCycle((current) => current + 1); setStep(0); }}>
        重新播放
      </button>
    </div>
  );
}
