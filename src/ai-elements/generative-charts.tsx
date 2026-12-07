'use client';

import { DataChart } from '../components/data-chart.js';
import { z } from 'zod';

const datum = z.object({ label: z.string(), value: z.number(), secondary: z.number().optional() });
const candle = z.object({ label: z.string(), open: z.number(), high: z.number(), low: z.number(), close: z.number() })
  .refine(({ open, high, low, close }) => low <= Math.min(open, close) && high >= Math.max(open, close));
const kinds = ['line', 'area', 'bar', 'stacked', 'combo', 'scatter', 'pie', 'donut', 'radar', 'radial', 'funnel', 'treemap', 'candlestick'] as const;
const properties = z.object({
  title: z.string(), variant: z.enum(kinds), data: z.array(datum).max(100).optional(), candles: z.array(candle).max(70).optional(),
});

export const generativeChartVocabulary = {
  DataVisualization: {
    description: '可用于趋势、比较、分布和金融行情的图表。candlestick 使用 candles，其余图表使用 data。',
    properties,
    render: (chart: z.infer<typeof properties>) => <DataChart {...chart} />,
  },
};
