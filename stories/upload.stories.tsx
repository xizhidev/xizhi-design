import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';

import { Upload } from '../src/index.js';

const meta = {
  id: 'ui-upload',
  title: '基础组件/Upload',
  component: Upload,
  tags: ['autodocs', '!dev'],
} satisfies Meta<typeof Upload>;

export default meta;

function FilePicker() {
  const [files, setFiles] = useState<File[]>([]);
  return (
    <Upload
      accept=".zip,.agent,.md"
      files={files}
      onFilesChange={setFiles}
      description="拖入 .zip、.agent 或 .md 文件，或点击选择"
    />
  );
}

export const Preview: StoryObj = {
  name: '点击或拖拽选文件',
  render: () => <FilePicker />,
};
