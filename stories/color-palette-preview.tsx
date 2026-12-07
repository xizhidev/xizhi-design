import { useEffect, useRef, useState } from 'react';

const families = {
  gray: '灰色', blue: '蓝色', red: '红色', green: '绿色',
  yellow: '黄色', orange: '橙色', purple: '紫色', cyan: '青色',
};

const shades = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950];

function ColorSwatch({ token, onCopy }: { token: string; onCopy: (message: string) => void }) {
  const button = useRef<HTMLButtonElement>(null);
  const [hex, setHex] = useState('');

  useEffect(() => {
    if (button.current) setHex(getComputedStyle(button.current).getPropertyValue(token).trim().toUpperCase());
  }, [token]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(`var(${token})`);
      onCopy(`已复制 var(${token})`);
    } catch {
      onCopy(`无法访问剪贴板，请手动复制 var(${token})。`);
    }
  }

  return (
    <button ref={button} type="button" onClick={copy}
      title={`复制 var(${token})`}
      className="flex min-w-0 flex-col gap-1.5 rounded-md p-1 text-left hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2">
      <span aria-hidden="true" className="block h-10 w-full rounded border border-border" style={{ backgroundColor: `var(${token})` }} />
      <code className="whitespace-nowrap text-[11px] leading-tight">{token}</code>
      <span className="text-[11px] tabular-nums text-muted-foreground">{hex}</span>
    </button>
  );
}

export function ColorPalettePreview() {
  const [message, setMessage] = useState('');

  return (
    <div className="space-y-5">
      <p className="min-h-5 text-sm text-muted-foreground" role="status">{message || '点击色块复制 CSS 变量引用。'}</p>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(72px,1fr))] gap-1">
        {['--white', '--black'].map((token) => <ColorSwatch key={token} token={token} onCopy={setMessage} />)}
      </div>
      {Object.entries(families).map(([family, label]) => (
        <section key={family} aria-label={label}>
          <h2 className="mb-2 text-sm font-semibold">{label} <code>--{family}</code></h2>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(72px,1fr))] gap-1">
            {shades.map((shade) => <ColorSwatch key={shade} token={`--${family}-${shade}`} onCopy={setMessage} />)}
          </div>
        </section>
      ))}
    </div>
  );
}
