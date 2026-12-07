import { RefreshCw } from 'lucide-react';
import { useId, type ComponentProps, type ReactNode } from 'react';
import { cn } from '../lib/cn.js';
import { Button } from './button.js';
import { Input } from './input.js';

export type CaptchaProps = Omit<ComponentProps<typeof Input>, 'id' | 'type' | 'className'> & {
  /** Challenge supplied by the host, such as an image issued by a server. */
  challenge: ReactNode;
  onRefresh?: () => void;
  loading?: boolean;
  label?: string;
  error?: string;
  className?: string;
};

export function Captcha({
  challenge, onRefresh, loading = false, label = '验证码', error,
  className, disabled, 'aria-describedby': describedBy, ...inputProps
}: CaptchaProps) {
  const inputId = useId();
  const errorId = inputId + '-error';

  return (
    <div data-slot="captcha" className={cn('grid w-full min-w-0 gap-2', className)}>
      <label htmlFor={inputId} className="text-sm font-medium">{label}</label>
      <div className="flex flex-wrap items-center gap-2" aria-busy={loading}>
        <Input
          autoComplete="off"
          {...inputProps}
          id={inputId}
          className="min-w-24 flex-1"
          disabled={disabled || loading}
          aria-invalid={error ? true : inputProps['aria-invalid']}
          aria-describedby={[describedBy, error && errorId].filter(Boolean).join(' ') || undefined}
        />
        <div className="flex min-h-9 items-center justify-center overflow-hidden rounded-md border border-border bg-muted px-2">
          {loading ? <span role="status" className="text-xs text-muted-foreground">加载验证码中</span> : challenge}
        </div>
        {onRefresh && (
          <Button type="button" variant="outline" size="icon" aria-label="刷新验证码"
            disabled={disabled || loading} onClick={onRefresh}>
            <RefreshCw aria-hidden="true" />
          </Button>
        )}
      </div>
      {error && <p id={errorId} role="alert" className="text-sm text-destructive">{error}</p>}
    </div>
  );
}

export type CaptchaSmsProps = Omit<ComponentProps<typeof Input>, 'type' | 'className'> & {
  onRequest: () => void;
  retryIn?: number;
  sending?: boolean;
  className?: string;
};

export function CaptchaSms({ onRequest, retryIn = 0, sending = false, className, disabled, ...props }: CaptchaSmsProps) {
  return (
    <div data-slot="captcha-sms" className={cn('flex w-full min-w-0 items-center gap-2', className)}>
      <Input aria-label="短信验证码" inputMode="numeric" autoComplete="one-time-code"
        placeholder="请输入验证码" {...props} disabled={disabled} />
      <Button type="button" variant="outline" className="shrink-0"
        disabled={disabled || sending || retryIn > 0} onClick={onRequest}>
        {sending ? '发送中…' : retryIn > 0 ? `${Math.ceil(retryIn)} 秒后重发` : '获取验证码'}
      </Button>
    </div>
  );
}

export type CaptchaSliderProps = {
  background: ReactNode;
  piece: ReactNode;
  /** Dimensions and position use the same coordinate system as the source image. */
  width: number;
  height: number;
  pieceWidth: number;
  pieceY: number;
  offset: number;
  onOffsetChange: (offset: number) => void;
  onConfirm: (offset: number) => void;
  busy?: boolean;
  error?: string;
  className?: string;
};

export function CaptchaSlider({
  background, piece, width, height, pieceWidth, pieceY, offset,
  onOffsetChange, onConfirm, busy = false, error, className,
}: CaptchaSliderProps) {
  const sliderId = useId();
  const max = Math.max(0, width - pieceWidth);
  const position = Math.min(max, Math.max(0, offset));

  return (
    <div data-slot="captcha-slider" className={cn('grid w-full min-w-0 gap-3', className)}>
      <div className="relative overflow-hidden rounded-lg bg-muted" style={{ aspectRatio: width / height }}>
        <div className="absolute inset-0 [&>img]:size-full">{background}</div>
        <div className="pointer-events-none absolute [&>img]:w-full"
          style={{ left: `${position / width * 100}%`, top: `${pieceY / height * 100}%`, width: `${pieceWidth / width * 100}%` }}>
          {piece}
        </div>
      </div>
      <label htmlFor={sliderId} className="sr-only">拖动滑块，将拼图移到缺口</label>
      <div className="relative" aria-busy={busy}>
        <span aria-hidden="true" className="pointer-events-none absolute inset-0 grid place-items-center pl-8 text-sm text-muted-foreground">
          {busy ? '验证中…' : '向右拖动滑块'}
        </span>
        <input id={sliderId} type="range" min={0} max={max} step={1} value={position}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? sliderId + '-error' : undefined}
          disabled={busy || max === 0}
          onChange={(event) => onOffsetChange(event.currentTarget.valueAsNumber)}
          onPointerUp={(event) => onConfirm(event.currentTarget.valueAsNumber)}
          onKeyDown={(event) => {
            if (event.key !== 'Enter') return;
            event.preventDefault();
            onConfirm(position);
          }}
          className="yd-captcha-track" />
      </div>
      {error && <p id={sliderId + '-error'} role="alert" className="text-sm text-destructive">{error}</p>}
    </div>
  );
}
