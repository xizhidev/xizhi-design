import { cn } from '../lib/cn.js';

type ProgressProps = Omit<React.ComponentProps<'div'>, 'children'> & {
  value?: number | null;
  max?: number;
};

function progressValue(value: number | null, max: number) {
  const safeMax = Number.isFinite(max) && max > 0 ? max : 100;
  const safeValue = Math.min(Math.max(Number.isFinite(value) ? Number(value) : 0, 0), safeMax);
  return { safeMax, safeValue, percent: (safeValue / safeMax) * 100 };
}

function ProgressBar({ value = 0, max = 100, className, ...props }: ProgressProps) {
  const { safeMax, safeValue, percent } = progressValue(value, max);

  return (
    <div
      data-slot="progress"
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={safeMax}
      aria-valuenow={safeValue}
      className={cn('relative h-2 w-full overflow-hidden rounded-full bg-muted', className)}
      {...props}
    >
      <div
        data-slot="progress-indicator"
        className="h-full rounded-full bg-primary transition-[width] duration-300 ease-out"
        style={{ width: `${percent}%` }}
      />
    </div>
  );
}

function CircularProgress({ value = 0, max = 100, className, ...props }: ProgressProps) {
  const { safeMax, safeValue, percent } = progressValue(value, max);

  return (
    <div data-slot="circular-progress" role="progressbar" aria-valuemin={0} aria-valuemax={safeMax}
      aria-valuenow={safeValue} className={cn('relative inline-grid size-16 place-items-center text-xs tabular-nums', className)} {...props}>
      <svg viewBox="0 0 36 36" className="absolute inset-0 size-full -rotate-90" fill="none" aria-hidden="true">
        <circle cx="18" cy="18" r="15" className="stroke-muted" strokeWidth="3" />
        {percent > 0 && <circle cx="18" cy="18" r="15" pathLength="100" strokeDasharray={`${percent} 100`}
          strokeWidth="3" strokeLinecap="round" className="stroke-primary motion-safe:transition-[stroke-dasharray]" />}
      </svg>
      <span aria-hidden="true">{Math.round(percent)}%</span>
    </div>
  );
}

const Progress = Object.assign(ProgressBar, { Circular: CircularProgress });
export { Progress, CircularProgress, type ProgressProps };
