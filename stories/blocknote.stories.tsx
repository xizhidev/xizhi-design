import type { Meta, StoryObj } from '@storybook/react';
import { useEffect, useRef } from 'react';
import type { PartialBlock } from '@blocknote/core';
import { BlockNote, type BlockNoteMenuItem } from '../src/components/blocknote.js';
import '../src/blocknote.css';

const initialContent: PartialBlock[] = [
  { type: 'heading', props: { level: 1 }, content: '项目评审记录' },
  { type: 'paragraph', content: '记录本轮评审的结论、待确认项，以及下一步的验收安排。' },
  { type: 'heading', props: { level: 2 }, content: '本轮目标' },
  { type: 'bulletListItem', content: '走通资料上传与失败重试。' },
  { type: 'bulletListItem', content: '核对窄屏布局和控件的键盘操作。' },
  { type: 'heading', props: { level: 3 }, content: '验收安排' },
  {
    type: 'table',
    content: { type: 'tableContent', headerRows: 1, rows: [
      { cells: ['场景', '验收结果'] },
      { cells: ['提交表单', '待复核'] },
      { cells: ['文件上传失败', '保留已填写内容'] },
    ] },
  },
];

const exportMenuItems: BlockNoteMenuItem[] = [{
  id: 'export-markdown',
  label: '导出 Markdown',
  onSelect: (blocks, editor) => {
    const markdown = editor.blocksToMarkdownLossy(blocks);
    const url = URL.createObjectURL(new Blob([markdown], { type: 'text/markdown;charset=utf-8' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = '项目评审记录.md';
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  },
}];

export default {
  id: 'ui-blocknote',
  title: '基础组件/BlockNote',
  component: BlockNote,
  tags: ['autodocs', '!dev'],
  parameters: { layout: 'padded' },
  args: { initialContent, menuItems: exportMenuItems },
  decorators: [(Story) => <div className="mx-auto w-full min-w-0 max-w-4xl"><Story /></div>],
} satisfies Meta<typeof BlockNote>;

type Story = StoryObj<typeof BlockNote>;

function LocalUploadPreview(args: React.ComponentProps<typeof BlockNote>) {
  const objectUrls = useRef<string[]>([]);
  useEffect(() => () => objectUrls.current.splice(0).forEach((url) => URL.revokeObjectURL(url)), []);

  return <BlockNote {...args} uploadFile={async (file) => {
    const url = URL.createObjectURL(file);
    objectUrls.current.push(url);
    return url;
  }} />;
}

export const Preview: Story = { name: '文档编辑', render: (args) => <LocalUploadPreview {...args} /> };
export const ReadOnly: Story = { name: '只读预览', args: { readOnly: true } };

export const Media: Story = {
  name: '媒体嵌入与本地上传',
  args: { initialContent: [{ type: 'video' }, { type: 'file' }, { type: 'audio' }, { type: 'image' }] },
  render: (args) => <LocalUploadPreview {...args} />,
};

export const CompactToolbar: Story = {
  name: '窄容器工具栏',
  render: (args) => <div className="w-[min(100%,24rem)]"><LocalUploadPreview {...args} /></div>,
};
