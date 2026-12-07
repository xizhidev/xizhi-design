'use client';

import { Pipette } from 'lucide-react';
import { useEffect, useId, useState } from 'react';
import { cn } from '../lib/cn.js';
import { Button } from './button.js';
import { Input } from './input.js';

type EyeDropperConstructor = new () => { open(): Promise<{ sRGBHex: string }> };

export type ColorPickerProps = {
  label?: string;
  value?: string;
  defaultValue?: string;
  onValueChange?: (color: string) => void;
  disabled?: boolean;
  showEyeDropper?: boolean;
  className?: string;
};

const isHex = (value: string) => /^#[0-9a-f]{6}$/i.test(value);

export function ColorPicker({
  label = '颜色', value, defaultValue = '#2563eb', onValueChange, disabled, showEyeDropper = true, className,
}: ColorPickerProps) {
  const id = useId();
  const [internal, setInternal] = useState(defaultValue);
  const color = value ?? internal;
  const [draft, setDraft] = useState(color);
  const [supported, setSupported] = useState(false);
  const [picking, setPicking] = useState(false);
  const [error, setError] = useState('');
  useEffect(() => setDraft(color), [color]);
  useEffect(() => setSupported(typeof getEyeDropper() === 'function'), []);

  function change(next: string) {
    setDraft(next);
    if (value === undefined) setInternal(next);
    onValueChange?.(next);
  }

  async function pick() {
    const EyeDropper = getEyeDropper();
    if (!EyeDropper) return;
    setPicking(true);
    setError('');
    try {
      const { sRGBHex } = await new EyeDropper().open();
      if (isHex(sRGBHex)) change(sRGBHex);
    } catch (cause) {
      if (!(cause instanceof DOMException && cause.name === 'AbortError')) setError('取色失败，请重试。');
    } finally {
      setPicking(false);
    }
  }

  return (
    <div data-slot="color-picker" className={cn('grid min-w-0 gap-2', className)}>
      <label htmlFor={id} className="text-sm font-medium">{label}</label>
      <div className="flex items-center gap-2">
        <input type="color" value={isHex(color) ? color : '#000000'} aria-label={`${label}色板`}
          disabled={disabled} onChange={(event) => change(event.currentTarget.value)}
          className="size-9 shrink-0 cursor-pointer rounded-md border border-input bg-background p-1 disabled:cursor-not-allowed" />
        <Input id={id} value={draft} spellCheck={false} maxLength={7} disabled={disabled}
          onChange={(event) => {
            const next = event.currentTarget.value;
            if (isHex(next)) change(next);
            else setDraft(next);
          }}
          onBlur={() => setDraft(color)} />
        {showEyeDropper && <Button type="button" size="icon-lg" variant="outline" aria-label="屏幕取色"
          title={supported ? '屏幕取色' : '此浏览器不支持屏幕取色'}
          disabled={disabled || picking || !supported} onClick={() => void pick()}>
          <Pipette aria-hidden="true" />
        </Button>}
      </div>
      {error && <span role="alert" className="text-xs text-destructive">{error}</span>}
    </div>
  );
}

function getEyeDropper() {
  return (window as Window & { EyeDropper?: EyeDropperConstructor }).EyeDropper;
}
