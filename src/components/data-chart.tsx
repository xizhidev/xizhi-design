'use client';

import { Area, Bar, CartesianGrid, ComposedChart, Funnel, FunnelChart as RechartsFunnelChart, Line, Pie, PieChart as RechartsPieChart, PolarAngleAxis, PolarGrid, Radar, RadarChart as RechartsRadarChart, RadialBar, RadialBarChart, ResponsiveContainer, Scatter, Tooltip, Treemap, XAxis, YAxis } from 'recharts';
import type { ReactNode } from 'react';

export type ChartPoint = { label: string; value: number; secondary?: number };
export type CandlestickPoint = { label: string; open: number; high: number; low: number; close: number };
export type DataChartProps = { title?: ReactNode; data: readonly ChartPoint[]; height?: number };
export type CandlestickChartProps = { title?: ReactNode; data: readonly CandlestickPoint[]; height?: number };

const colors = ['var(--primary)', '#138270', '#a65a26', '#8255bf', '#2589bb'];
const kinds = ['line', 'area', 'bar', 'stacked', 'combo', 'scatter', 'pie', 'donut', 'radar', 'radial', 'funnel', 'treemap', 'candlestick'] as const;

export type DataChartVariant = typeof kinds[number];

export function DataChart({ title, ...plot }: {
  title?: ReactNode;
  variant: DataChartVariant;
  data?: readonly ChartPoint[];
  candles?: readonly CandlestickPoint[];
  height?: number;
}) {
  return (
    <figure className="yd-generative-chart">
      {title != null && <figcaption>{title}</figcaption>}
      <ChartPlot {...plot} />
    </figure>
  );
}

function Candlestick({ candles, height }: { candles: readonly CandlestickPoint[]; height: number }) {
  if (!candles.length) return null;
  const min = Math.min(...candles.map(({ low }) => low));
  const max = Math.max(...candles.map(({ high }) => high));
  const y = (value: number) => 166 - (value - min) / (max - min || 1) * 146;
  const step = 286 / candles.length;
  const width = Math.min(step * 0.58, 26);
  return (
    <svg className="yd-candlesticks" style={{ height }} viewBox="0 0 350 202" role="img" aria-label="K 线图，显示开盘、最高、最低和收盘价">
      {[0, 1, 2, 3].map((tick) => {
        const value = min + (max - min) * tick / 3;
        return <g key={tick}><line x1={42} x2={333} y1={y(value)} y2={y(value)} className="yd-chart-grid" /><text x={39} y={y(value) + 4} textAnchor="end">{Number(value.toFixed(2))}</text></g>;
      })}
      {candles.map(({ label, open, high, low, close }, i) => {
        const x = 44 + (i + 0.5) * step;
        const top = y(Math.max(open, close));
        return (
          <g key={i}>
            <g className={close >= open ? 'yd-candle-up' : 'yd-candle-down'}>
              <title>{`${label} 开盘 ${open}，最高 ${high}，最低 ${low}，收盘 ${close}`}</title>
              <line x1={x} x2={x} y1={y(high)} y2={y(low)} stroke="currentColor" />
              <rect x={x - width / 2} width={width} y={top} height={Math.max(1, y(Math.min(open, close)) - top)} fill="currentColor" />
            </g>
            {i % Math.ceil(candles.length / 7) === 0 && <text x={x} y={190} textAnchor="middle">{label}</text>}
          </g>
        );
      })}
    </svg>
  );
}

function ChartPlot({ variant, data = [], candles = [], height = 220 }: { variant: DataChartVariant; data?: readonly ChartPoint[]; candles?: readonly CandlestickPoint[]; height?: number }) {
  const points = data.map((point, index) => ({ ...point, fill: colors[index % colors.length] }));
  if (variant === 'candlestick') return <Candlestick candles={candles} height={height} />;
  if (variant === 'pie' || variant === 'donut') return (
    <ResponsiveContainer width="100%" height={height}><RechartsPieChart>
      <Pie data={points} dataKey="value" nameKey="label" innerRadius={variant === 'donut' ? '53%' : 0} outerRadius="75%" isAnimationActive={false} />
      <Tooltip />
    </RechartsPieChart></ResponsiveContainer>
  );
  if (variant === 'radial') return <ResponsiveContainer width="100%" height={height}><RadialBarChart data={points} innerRadius="20%" outerRadius="90%"><RadialBar dataKey="value" isAnimationActive={false} /><Tooltip /></RadialBarChart></ResponsiveContainer>;
  if (variant === 'radar') return <ResponsiveContainer width="100%" height={height}><RechartsRadarChart data={points} outerRadius="65%"><PolarGrid /><PolarAngleAxis dataKey="label" /><Radar dataKey="value" fill={colors[0]} fillOpacity={0.3} stroke={colors[0]} isAnimationActive={false} /><Tooltip /></RechartsRadarChart></ResponsiveContainer>;
  if (variant === 'funnel') return <ResponsiveContainer width="100%" height={height}><RechartsFunnelChart><Funnel data={points} dataKey="value" nameKey="label" isAnimationActive={false} /><Tooltip /></RechartsFunnelChart></ResponsiveContainer>;
  if (variant === 'treemap') return <ResponsiveContainer width="100%" height={height}><Treemap data={points.map((point) => ({ ...point, name: point.label }))} dataKey="value" fill={colors[0]} stroke="var(--card)" isAnimationActive={false}><Tooltip /></Treemap></ResponsiveContainer>;

  return (
    <ResponsiveContainer width="100%" height={height}>
      <ComposedChart data={points} margin={{ left: 0, right: 10, top: 10, bottom: 0 }}>
        <CartesianGrid stroke="var(--border)" vertical={false} />
        <XAxis dataKey="label" tick={{ fill: 'var(--muted-foreground)', fontSize: 11 }} />
        <YAxis width={variant === 'scatter' ? 36 : 42} tick={{ fill: 'var(--muted-foreground)', fontSize: 11 }} />
        <Tooltip />
        {variant === 'line' && <Line dataKey="value" name="数值" stroke={colors[0]} strokeWidth={2} isAnimationActive={false} />}
        {variant === 'area' && <Area dataKey="value" name="数值" stroke={colors[0]} fill={colors[0]} fillOpacity={0.25} isAnimationActive={false} />}
        {(variant === 'bar' || variant === 'stacked' || variant === 'combo') && <Bar dataKey="value" name="主系列" fill={colors[0]} stackId={variant === 'stacked' ? 'total' : undefined} isAnimationActive={false} />}
        {variant === 'stacked' && <Bar dataKey="secondary" name="次系列" fill={colors[1]} stackId="total" isAnimationActive={false} />}
        {variant === 'combo' && <Line dataKey="secondary" name="次系列" stroke={colors[1]} strokeWidth={2} isAnimationActive={false} />}
        {variant === 'scatter' && <Scatter dataKey="value" name="观测值" fill={colors[0]} isAnimationActive={false} />}
      </ComposedChart>
    </ResponsiveContainer>
  );
}

export function LineChart(props: DataChartProps) {
  return <DataChart {...props} variant="line" />;
}

export function AreaChart(props: DataChartProps) {
  return <DataChart {...props} variant="area" />;
}

export function BarChart(props: DataChartProps) {
  return <DataChart {...props} variant="bar" />;
}

export function StackedBarChart(props: DataChartProps) {
  return <DataChart {...props} variant="stacked" />;
}

export function ComboChart(props: DataChartProps) {
  return <DataChart {...props} variant="combo" />;
}

export function ScatterChart(props: DataChartProps) {
  return <DataChart {...props} variant="scatter" />;
}

export function PieChart(props: DataChartProps) {
  return <DataChart {...props} variant="pie" />;
}

export function DonutChart(props: DataChartProps) {
  return <DataChart {...props} variant="donut" />;
}

export function RadarChart(props: DataChartProps) {
  return <DataChart {...props} variant="radar" />;
}

export function RadialChart(props: DataChartProps) {
  return <DataChart {...props} variant="radial" />;
}

export function FunnelChart(props: DataChartProps) {
  return <DataChart {...props} variant="funnel" />;
}

export function TreemapChart(props: DataChartProps) {
  return <DataChart {...props} variant="treemap" />;
}

export function CandlestickChart({ data, ...props }: CandlestickChartProps) {
  return <DataChart {...props} variant="candlestick" candles={data} />;
}
