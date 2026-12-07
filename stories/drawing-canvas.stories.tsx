import type { Meta, StoryObj } from '@storybook/react';
import { DrawingCanvas } from '../src/index.js';
import { downloadFile } from './support-download.js';

export default {
  id: 'ui-drawing-canvas',
  title: '基础组件/DrawingCanvas',
  component: DrawingCanvas,
  tags: ['autodocs', '!dev'],
  parameters: { layout: 'padded' },
} satisfies Meta<typeof DrawingCanvas>;

export const Preview: StoryObj = {
  name: '无限画布、文字选框与 PNG 导出',
  render: () => <DrawingCanvas className="mx-auto w-full max-w-3xl"
    onExport={(image) => downloadFile(image, 'drawing.png')} />,
};
