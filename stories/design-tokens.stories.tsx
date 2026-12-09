import { useEffect, useId, useRef, useState, type CSSProperties } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Badge, Button, ColorPicker, Input, Popover, PopoverContent, PopoverTrigger, Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../src/index.js';
import tokensSource from '../src/tokens.css?raw';
import colorsSource from '../src/colors.css?raw';
import { downloadFile } from './support-download.js';

const groups = [
  { title: '标准色阶', prefix: /^--(?:gray|blue|red|green|yellow|orange|purple|cyan|white|black)(?:-\d+)?$/ },
  { title: '字体排版', prefix: /^(--font-|--type-)/ },
  { title: '间距与控件尺寸', prefix: /^(--spacing$|--space-|--.*-height(?:-|$))/ },
  { title: '圆角', prefix: /^--radius/ },
  { title: '阴影', prefix: /^--shadow-/ },
  { title: '侧栏', prefix: /^--sidebar/ },
  { title: '图表系列', prefix: /^--chart-/ },
  { title: '反馈与运行状态', prefix: /^(--status-|--ai-element-)/ },
  { title: '聊天与输入区', prefix: /^(--composer-|--message-user-|--user-message-|--send-)/ },
  { title: '代码与终端', prefix: /^(--code-block-|--terminal-)/ },
  { title: '渐变与动效', prefix: /gradient|^--welcome-|^--workbench-ambient-/ },
  { title: '颜色基值与兼容别名', prefix: /^(--cream$|--charcoal|--off-white$|--muted-gray$|--border-warm$|--neutral-action$)/ },
] as const;

const semantic = { title: '语义颜色与控件状态', prefix: /^--/ };
const tokenNames = [...new Set(['--spacing', ...[...(tokensSource + colorsSource).matchAll(/^\s+(--[\w-]+)\s*:/gm)].map((match) => match[1])])].sort();
const tokenGroups = [semantic, ...groups].map((group) => ({
  ...group,
  names: tokenNames.filter((name) => (groups.find(({ prefix }) => prefix.test(name)) ?? semantic) === group),
}));

function TokenPreview({ name, value }: { name: string; value: string }) {
  const sample = `var(${name})`;
  const box = 'inline-block h-6 w-12 rounded border';
  if (name.startsWith('--font-')) return <span style={{ fontFamily: sample }}>设计系统 Aa 123</span>;
  if (name.endsWith('-leading')) return <span className="inline-block" style={{ lineHeight: sample }}>第一行<br />第二行</span>;
  if (name.startsWith('--type-')) return <span style={{ fontSize: sample }}>字形 Aa 123</span>;
  if (name === '--spacing' || name.startsWith('--space-') || /-height(?:-|$)/.test(name)) {
    return <span aria-hidden="true" className="flex items-center"><span className="h-4 w-3 bg-primary" /><span style={{ width: sample }} /><span className="h-4 w-3 bg-primary" /></span>;
  }
  if (name.startsWith('--radius')) return <span aria-hidden="true" className={box} style={{ borderRadius: sample }} />;
  if (name.startsWith('--shadow-')) return <span aria-hidden="true" className={box} style={{ boxShadow: sample }} />;
  if (value.includes('gradient(')) return <span aria-hidden="true" className={box} style={{ backgroundImage: sample }} />;
  if (value && CSS.supports('color', value)) return <span aria-hidden="true" className={box} style={{ backgroundColor: sample }} />;
  return null;
}

function ThemeSample({ style, mode }: { style?: CSSProperties; mode?: 'light' | 'dark' }) {
  const id = useId();

  return (
    <section data-review-mode={mode} style={{ fontFamily: 'var(--font-ui)', borderRadius: 'var(--radius-card)', gap: 'calc(var(--spacing) * 4)', ...style }} className={`grid max-w-md border bg-card p-5 text-card-foreground ${mode === "dark" ? "dark" : ""}`}>
      <div className="flex items-center gap-2">
        <h2 className="text-base font-semibold">工作区配置</h2>
        <Badge variant="subtle">草稿</Badge>
      </div>
      <div className="grid gap-2">
        <label htmlFor={id} className="text-sm text-muted-foreground">工作区名称</label>
        <Input id={id} defaultValue="设计团队" />
      </div>
      <div className="flex gap-2"><Button>保存设置</Button><Button variant="outline">取消</Button></div>
    </section>
  );
}

function TokenReference({ theme }: { theme: string }) {
  const scope = useRef<HTMLDivElement>(null);
  const [values, setValues] = useState<Record<string, string>>({});
  const [filter, setFilter] = useState('');

  useEffect(() => {
    if (!scope.current) return;
    const styles = getComputedStyle(scope.current);
    setValues(Object.fromEntries(tokenNames.map((name) => [name, styles.getPropertyValue(name).trim()])));
  }, [theme]);

  const query = filter.trim().toLowerCase();
  const matches = tokenGroups
    .map((group) => ({ ...group, names: group.names.filter((name) => name.includes(query)) }))
    .filter(({ names }) => names.length > 0);

  return (
    <div ref={scope} className="grid w-full max-w-3xl gap-4 text-sm">
      <ThemeSample />
      <label className="grid gap-2">
        筛选令牌
        <Input value={filter} onChange={(event) => setFilter(event.currentTarget.value)} placeholder="例如 primary 或 radius" />
      </label>
      {matches.length === 0 && <p role="status">没有匹配的令牌。</p>}
      {matches.map(({ title, names }, index) => (
        <details key={title} open={Boolean(query) || index < 2} className="overflow-hidden rounded-xl border bg-card">
          <summary className="cursor-pointer p-3 font-semibold">
            {title} <span className="ml-2 font-normal text-muted-foreground">{names.length} 项</span>
          </summary>
          <ul className="m-0 list-none p-0">
            {names.map((name) => (
              <li key={name} className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] items-center gap-x-3 gap-y-1 border-t p-2 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_8rem]">
                <code className="break-all">{name}</code>
                <code className="break-all text-muted-foreground">{values[name] || '—'}</code>
                <TokenPreview name={name} value={values[name] ?? ''} />
              </li>
            ))}
          </ul>
        </details>
      ))}
    </div>
  );
}

function parsePickerColor(value: string) {
  const hex = /^(#[a-f0-9]{6})([a-f0-9]{2})?$/i.exec(value);
  if (hex) return { hex: hex[1], alpha: hex[2] ? Math.round(parseInt(hex[2], 16) / 255 * 10000) / 10000 : 1 };

  const rgb = /^rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)(?:\s*,\s*(\d*\.?\d+)\s*)?\)$/i.exec(value);
  if (!rgb) return undefined;
  return {
    hex: `#${rgb.slice(1, 4).map((channel) => Math.min(255, Number(channel)).toString(16).padStart(2, '0')).join('')}`,
    alpha: rgb[4] === undefined ? 1 : Math.min(1, Number(rgb[4])),
  };
}

function withOpacity(hex: string, alpha: number) {
  if (alpha === 1) return hex;
  const channels = [1, 3, 5].map((offset) => parseInt(hex.slice(offset, offset + 2), 16));
  return `rgba(${channels.join(', ')}, ${alpha})`;
}

type ThemeMode = 'light' | 'dark';
type Overrides = Partial<Record<string, string>>;

function validTokenValue(value: string) {
  return !/[;{}<>]|\/\*/.test(value) && CSS.supports('--xizhi-token', value);
}

function CustomBrandTheme() {
  const scope = useRef<HTMLDivElement>(null);
  const [brand, setBrand] = useState('my-brand');
  const [mode, setMode] = useState<ThemeMode>('light');
  const [filter, setFilter] = useState('');
  const [base, setBase] = useState<Record<string, string>>({});
  const [drafts, setDrafts] = useState<Record<ThemeMode, Overrides>>({ light: {}, dark: {} });

  useEffect(() => {
    if (!scope.current) return;
    const computed = getComputedStyle(scope.current);
    setBase(Object.fromEntries(tokenNames.map((name) => [name, computed.getPropertyValue(name).trim()])));
  }, [mode]);

  const query = filter.trim().toLowerCase();
  const matches = tokenGroups.map((group) => ({
    ...group, names: group.names.filter((name) => name.includes(query)),
  })).filter(({ names }) => names.length);
  const validBrand = /^[a-z][a-z0-9-]*$/.test(brand);
  const hasInvalid = Object.values(drafts).some((draft) => Object.values(draft).some((value) => value && !validTokenValue(value)));
  const overridesFor = (theme: ThemeMode) =>
    Object.entries(drafts[theme]).filter((entry): entry is [string, string] => Boolean(entry[1] && validTokenValue(entry[1])));
  const tokens = Object.fromEntries(overridesFor(mode));
  const css = (['light', 'dark'] as const).flatMap((theme) => {
    const entries = overridesFor(theme);
    if (!entries.length) return [];
    const selector = theme === 'dark' ? `.dark[data-xizhi-brand="${brand}"]` : `[data-xizhi-brand="${brand}"]:not(.dark)`;
    return [`${selector} {\n${entries.map(([key, value]) => `  ${key}: ${value};`).join('\n')}\n}\n`];
  }).join('\n');
  const markdown = `# ${brand}\n\n先导入 @xizhidev/design/styles.css，再导入 ${brand}.css。给根元素设置 data-xizhi-brand="${brand}"，深色模式同时添加 dark 类。\n\n\`\`\`css\n${css}\`\`\`\n`;
  const canExport = validBrand && !hasInvalid && css.length > 0;

  function editToken(name: string, value: string) {
    setDrafts((previous) => ({ ...previous, [mode]: { ...previous[mode], [name]: value } }));
  }

  return (
    <div className="grid w-full max-w-3xl gap-4 text-sm">
      <div ref={scope} data-review-mode={mode} hidden />
      <div className="flex flex-wrap items-end gap-3">
        <label className="grid gap-2">主题标识
          <Input value={brand} aria-invalid={!validBrand} onChange={(event) => setBrand(event.currentTarget.value)} />
        </label>
        <div className="grid gap-2">
          <span>基础主题</span>
          <Select value={mode} items={[{ value: 'light', label: '浅色' }, { value: 'dark', label: '深色' }]}
            onValueChange={(value) => { if (value === 'light' || value === 'dark') setMode(value); }}>
            <SelectTrigger aria-label="基础主题" className="min-w-24"><SelectValue /></SelectTrigger>
            <SelectContent><SelectItem value="light">浅色</SelectItem><SelectItem value="dark">深色</SelectItem></SelectContent>
          </Select>
        </div>
      </div>
      {!validBrand && <p className="text-destructive">使用小写字母开头，后续可用数字或连字符。</p>}
      <ThemeSample mode={mode} style={tokens as CSSProperties} />
      <label className="grid gap-2">筛选令牌
        <Input value={filter} onChange={(event) => setFilter(event.currentTarget.value)} placeholder="例如 blue、font 或 radius" />
      </label>
      <p className="text-muted-foreground">留空沿用基础主题。浅色和深色分别记录修改，导出时包含两套覆盖值。</p>
      {matches.length === 0 && <p role="status">没有匹配的令牌。</p>}
      {matches.map(({ title, names }) => (
        <details key={title} open={Boolean(query) || title === semantic.title} className="overflow-hidden rounded-xl border bg-card">
          <summary className="cursor-pointer p-3 font-semibold">{title} <span className="ms-2 font-normal text-muted-foreground">{names.length} 项</span></summary>
          {names.map((name) => {
            const draft = drafts[mode][name] ?? '';
            const invalid = Boolean(draft && !validTokenValue(draft));
            const value = invalid || !draft ? base[name] ?? '' : draft;
            const pickerValue = parsePickerColor(value);
            return (
              <div key={name} className="grid items-center gap-2 border-t p-3 grid-cols-[minmax(0,1fr)_auto] sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_4rem]">
                <label className="contents">
                  <code className="col-span-2 break-all sm:col-span-1">{name}</code>
                  <Input value={draft} aria-invalid={invalid} placeholder={base[name] ?? ''} onChange={(event) => editToken(name, event.currentTarget.value)} />
                </label>
                {pickerValue ? (
                  <Popover>
                    <PopoverTrigger
                      aria-label={`编辑 ${name} 颜色`}
                      title={`编辑 ${name} 颜色`}
                      render={<Button variant="outline" className="h-8 w-12 cursor-pointer p-0" style={{ backgroundColor: value }} />}
                    />
                    <PopoverContent align="end" className="grid w-64 gap-3">
                      <ColorPicker label="基色" showEyeDropper={false} value={pickerValue.hex}
                        onValueChange={(next) => editToken(name, withOpacity(next, pickerValue.alpha))} />
                      <label className="grid gap-1">
                        <span>不透明度 {Number((pickerValue.alpha * 100).toFixed(2))}%</span>
                        <input type="range" min={0} max={100} step="0.01" value={Number((pickerValue.alpha * 100).toFixed(2))}
                          onChange={(event) => editToken(name, withOpacity(pickerValue.hex, event.currentTarget.valueAsNumber / 100))} />
                      </label>
                      <span aria-hidden="true" className="h-8 rounded border" style={{ backgroundColor: value }} />
                    </PopoverContent>
                  </Popover>
                ) : (
                  <span style={{ [name]: value } as CSSProperties}><TokenPreview name={name} value={value} /></span>
                )}
                {invalid && <span className="text-destructive col-span-full">请输入单个 CSS 值，例如 #3B82F6、12px 或 var(--blue-500)。</span>}
              </div>
            );
          })}
        </details>
      ))}
      <div className="flex flex-wrap gap-2">
        <Button disabled={!canExport} onClick={() => downloadFile(new Blob([css], { type: 'text/css' }), `${brand}.css`)}>导出 CSS</Button>
        <Button variant="outline" disabled={!canExport} onClick={() => downloadFile(new Blob([markdown], { type: 'text/markdown' }), 'design.md')}>导出 design.md</Button>
      </div>
      {validBrand && css && <pre className="max-w-full overflow-auto rounded-lg border bg-card p-3 text-xs"><code>{css}</code></pre>}
    </div>
  );
}

const meta = {
  id: 'foundation-design-tokens',
  title: '设计基础/设计令牌',
  tags: ['!autodocs'],
  parameters: { layout: 'padded' },
} satisfies Meta;
export default meta;

export const Light: StoryObj = {
  name: 'Xizhi 浅色',
  globals: { theme: 'light' },
  render: () => <TokenReference theme="light" />,
};

export const Dark: StoryObj = {
  name: 'Xizhi 深色',
  globals: { theme: 'dark' },
  render: () => <TokenReference theme="dark" />,
};

export const Custom: StoryObj = { name: '自定义品牌主题', render: () => <CustomBrandTheme /> };
