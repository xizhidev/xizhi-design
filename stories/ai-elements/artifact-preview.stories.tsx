/// <reference types="vite/client" />

import type { Meta, StoryObj } from '@storybook/react';
import { ArtifactPreview, type ArtifactPreviewProps } from '../../src/ai-elements/index.js';
import { StreamPreview } from './support/stream-preview.js';
import { WorkConversationExample } from './support/work-conversation-example.js';
import board from './support/artifact-fixtures/project-board.html?raw';

const docx = new URL('./support/artifact-fixtures/review-notes.docx', import.meta.url).href;
const pdf = new URL('./support/artifact-fixtures/review-notes.pdf', import.meta.url).href;
const pageOne = new URL('./support/artifact-fixtures/review-1.png', import.meta.url).href;
const pageTwo = new URL('./support/artifact-fixtures/review-2.png', import.meta.url).href;
const htmlUrl = new URL('./support/artifact-fixtures/project-board.html', import.meta.url).href;
const pages = [{ id: 'decisions', url: pageOne, label: '评审结论' }, { id: 'actions', url: pageTwo, label: '后续待办' }];
const office: ArtifactPreviewProps['artifact'] = { id: 'review', name: '设计评审纪要.docx', kind: 'docx', revision: 1, pages, pdfUrl: pdf, downloadUrl: docx };

function FileExample({ artifact = office }: { artifact?: ArtifactPreviewProps['artifact'] } = {}) {
  return (
    <StreamPreview steps={2} interval={850}>
      {(step) => <ArtifactPreview
        artifact={{ ...artifact, downloadUrl: step > 0 ? artifact.downloadUrl : undefined }}
        status={step === 0 ? 'generating' : step === 1 ? 'preparing' : 'ready'}
      />}
    </StreamPreview>
  );
}

function HtmlExample() {
  return (
    <StreamPreview steps={6} interval={450}>
      {(step, playing) => <ArtifactPreview
        artifact={{
          id: 'board', kind: 'html', name: '项目交付看板.html',
          source: board.slice(0, Math.floor(board.length * step / 6)),
          previewHtml: playing ? undefined : board,
          downloadUrl: playing ? undefined : htmlUrl,
        }}
        status={playing ? 'generating' : 'ready'}
      />}
    </StreamPreview>
  );
}

export default {
  id: 'ai-artifact-preview',
  title: 'AI Element/ArtifactPreview',
  component: ArtifactPreview,
  tags: ['autodocs', '!dev'],
  parameters: { layout: 'padded' },
} satisfies Meta<typeof ArtifactPreview>;

export const Preview: StoryObj = { name: '交互预览', render: () => <FileExample /> };
export const WorkExample: StoryObj = {
  name: '生成 Word 纪要',
  tags: ['dev'],
  render: () => (
    <WorkConversationExample scenario="artifact-preview" userPrompt="把设计评审结论和待办整理成 Word 会议纪要。">
      <FileExample />
    </WorkConversationExample>
  ),
};

export const Html: StoryObj = {
  name: '生成 HTML 看板',
  tags: ['dev'],
  render: () => (
    <WorkConversationExample scenario="artifact-preview" userPrompt="生成一个 HTML 看板，汇总本周的交付进展。">
      <HtmlExample />
    </WorkConversationExample>
  ),
};

export const Pdf: StoryObj = {
  name: '生成 PDF 纪要',
  tags: ['dev'],
  render: () => (
    <WorkConversationExample scenario="artifact-preview" userPrompt="把这份设计评审纪要导出成 PDF。">
      <FileExample artifact={{ ...office, kind: 'pdf', name: '设计评审纪要.pdf', downloadUrl: pdf }} />
    </WorkConversationExample>
  ),
};

const deck = new URL('./support/artifact-fixtures/delivery.pptx', import.meta.url).href;
const deckPdf = new URL('./support/artifact-fixtures/delivery.pdf', import.meta.url).href;
const slideOne = new URL('./support/artifact-fixtures/slide-1.png', import.meta.url).href;
const slideTwo = new URL('./support/artifact-fixtures/slide-2.png', import.meta.url).href;
const workbook = new URL('./support/artifact-fixtures/delivery.xlsx', import.meta.url).href;

export const Presentation: StoryObj = {
  name: '生成 PPT 汇报',
  tags: ['dev'],
  render: () => (
    <WorkConversationExample scenario="artifact-preview" userPrompt="把交付进展和接下来的安排做成一份宽屏汇报。">
      <FileExample artifact={{
      id: 'delivery-slides', kind: 'pptx', name: '交付评审.pptx', downloadUrl: deck, pdfUrl: deckPdf,
      pages: [
        { id: 'summary', url: slideOne, label: '交付评审封面' },
        { id: 'next', url: slideTwo, label: '下一步工作' },
      ],
      }} />
    </WorkConversationExample>
  ),
};

export const Spreadsheet: StoryObj = {
  name: '生成 Excel 进度表',
  tags: ['dev'],
  render: () => (
    <WorkConversationExample scenario="artifact-preview" userPrompt="做一个 Excel，把交付进度和风险分成两个工作表。">
      <FileExample artifact={{
      id: 'delivery-workbook', kind: 'xlsx', name: '交付进度.xlsx', downloadUrl: workbook,
      sheets: [
        { id: 'progress', name: '进度', columns: ['事项', '状态'], rows: [['深色主题', '已完成'], ['预览卡片', '联调中']] },
        { id: 'risks', name: '风险', columns: ['风险', '处理方式'], rows: [['缺少字体', '部署统一字体'], ['预览超时', '保留原文件下载']] },
      ],
      }} />
    </WorkConversationExample>
  ),
};

export const Map: StoryObj = {
  name: '生成步行路线地图',
  tags: ['dev'],
  render: () => (
    <WorkConversationExample scenario="artifact-preview" userPrompt="在地图上标出滨水公园的步行路线和三个停留点。">
      <FileExample artifact={{
        id: 'walking-route', kind: 'map', name: '滨水公园步行路线',
        map: {
          bounds: [0, 0, 640, 380],
          areas: [
            { id: 'river', kind: 'water', points: [[0, 270], [115, 235], [285, 285], [425, 238], [640, 292], [640, 380], [0, 380]] },
            { id: 'park', kind: 'park', points: [[145, 80], [465, 58], [560, 177], [425, 238], [285, 285], [145, 230]] },
            { id: 'west', kind: 'block', points: [[22, 52], [124, 60], [119, 126], [30, 123]] },
            { id: 'east', kind: 'block', points: [[485, 35], [605, 50], [594, 115], [505, 100]] },
          ],
          routes: [{ id: 'walk', points: [[103, 174], [191, 176], [247, 133], [325, 142], [380, 196], [454, 207], [511, 163]] }],
          markers: [
            { id: 'start', point: [103, 174], label: '西门', detail: '步行起点。从西门沿绿道进入。' },
            { id: 'lawn', point: [325, 142], label: '中央草坪', detail: '适合休息。从西门步行约 12 分钟。' },
            { id: 'lookout', point: [511, 163], label: '观景平台', detail: '路线终点。可在这里观赏河湾。' },
          ],
        },
      }} />
    </WorkConversationExample>
  ),
};
