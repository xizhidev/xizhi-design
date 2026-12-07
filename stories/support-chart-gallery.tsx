import { DataChart, type ChartPoint, type DataChartVariant } from '../src/components/data-chart.js';

const weekly: ChartPoint[] = [
  { label: '周一', value: 32, secondary: 16 },
  { label: '周二', value: 48, secondary: 21 },
  { label: '周三', value: 43, secondary: 18 },
  { label: '周四', value: 61, secondary: 25 },
];
const channels = [
  { label: '站内', value: 46 }, { label: '搜索', value: 28 },
  { label: '推荐', value: 16 }, { label: '活动', value: 10 },
];
const candles = [
  { label: '周一', open: 18, high: 23, low: 16, close: 21 },
  { label: '周二', open: 21, high: 24, low: 18, close: 19 },
  { label: '周三', open: 19, high: 26, low: 18, close: 24 },
  { label: '周四', open: 24, high: 27, low: 22, close: 25 },
];

const cases: readonly { variant: DataChartVariant; name: string; scenario: string; data?: readonly ChartPoint[] }[] = [
  { variant: 'line', name: '折线图', scenario: '每日活跃用户', data: weekly },
  { variant: 'area', name: '面积图', scenario: '一周访问量趋势', data: weekly },
  { variant: 'bar', name: '柱状图', scenario: '不同渠道的访问量', data: channels },
  { variant: 'stacked', name: '堆叠柱状图', scenario: '每日新访客与回访用户', data: weekly },
  { variant: 'combo', name: '组合图', scenario: '新增用户与付费用户', data: weekly },
  { variant: 'scatter', name: '散点图', scenario: '各批次采样结果', data: weekly },
  { variant: 'pie', name: '饼图', scenario: '流量来源占比', data: channels },
  { variant: 'donut', name: '环图', scenario: '获客渠道构成', data: channels },
  { variant: 'radar', name: '雷达图', scenario: '服务能力评分', data: [
    { label: '质量', value: 93 }, { label: '速度', value: 82 }, { label: '稳定', value: 87 },
    { label: '体验', value: 76 }, { label: '支持', value: 85 },
  ] },
  { variant: 'radial', name: '径向条形图', scenario: '各渠道目标完成率', data: channels },
  { variant: 'funnel', name: '漏斗图', scenario: '从曝光到支付的转化', data: [
    { label: '曝光', value: 850 }, { label: '点击', value: 480 },
    { label: '加购', value: 260 }, { label: '支付', value: 140 },
  ] },
  { variant: 'treemap', name: '矩形树图', scenario: '各渠道的流量规模', data: channels },
  { variant: 'candlestick', name: 'K 线图', scenario: '模拟行情的开高低收' },
];

export function ChartGallery() {
  return (
    <section aria-labelledby="ready-made-charts">
      <h2 id="ready-made-charts">基础图表案例</h2>
      <div className="chart-gallery">
        {cases.map(({ variant, name, scenario, data }) => (
          <article className="chart-gallery-card" key={variant}>
            <header>
              <h3><a href={`./?path=/docs/ui-chart-${variant}--docs`} target="_top">{name}</a></h3>
              <span>{scenario}</span>
            </header>
            <DataChart variant={variant} data={data} candles={variant === 'candlestick' ? candles : undefined} height={180} />
          </article>
        ))}
      </div>
    </section>
  );
}
