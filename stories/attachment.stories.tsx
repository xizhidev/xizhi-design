import { WorkConversationExample } from "./ai-elements/support/work-conversation-example.js";
import { MessageAttachments } from "../src/ai-elements/message-attachment.js";
import type { Meta, StoryObj } from '@storybook/react';
import { FileText, ImageIcon } from 'lucide-react';
import {
  Attachment, AttachmentContent, AttachmentDescription, AttachmentTrigger,
  AttachmentGroup, AttachmentMedia, AttachmentProgress, AttachmentTitle,
  Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger, Spinner,
} from '../src/index.js';
import { FileBox } from 'lucide-react';

export default {
  id: 'ui-attachment',
  title: '基础组件/Attachment',
  component: Attachment,
  tags: ['autodocs', '!dev'],
} satisfies Meta;

export const Preview: StoryObj = {
  name: '图片缩略图与预览',
  render: () => (
    <Dialog>
      <Attachment className="w-full max-w-xs flex-nowrap p-2">
        <AttachmentMedia variant="image">
          <FileBox aria-hidden="true" size={36} />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>上传入口插图.png</AttachmentTitle>
          <AttachmentDescription>图片 · 已上传</AttachmentDescription>
        </AttachmentContent>
        <DialogTrigger render={<AttachmentTrigger />} aria-label="预览上传入口插图.png" />
      </Attachment>
      <DialogContent>
        <DialogTitle>上传入口插图.png</DialogTitle>
        <DialogDescription>图片预览</DialogDescription>
        <div className="grid place-items-center rounded-lg bg-muted p-6">
          <FileBox aria-hidden="true" size={36} />
        </div>
      </DialogContent>
    </Dialog>
  ),
};

export const UploadStates: StoryObj = {
  name: '上传与处理状态',
  render: () => (
    <AttachmentGroup className="w-full max-w-sm flex-col">
      <Attachment state="uploading" className="w-full flex-nowrap px-2">
        <AttachmentMedia><FileText aria-hidden="true" /></AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>设计规范.pdf</AttachmentTitle>
          <AttachmentDescription>上传中 · 64%</AttachmentDescription>
          <AttachmentProgress value={64} />
        </AttachmentContent>
      </Attachment>
      <Attachment state="processing" className="w-full flex-nowrap px-2">
        <AttachmentMedia><Spinner aria-hidden="true" /></AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>封面图片.png</AttachmentTitle>
          <AttachmentDescription>正在生成预览</AttachmentDescription>
        </AttachmentContent>
      </Attachment>
      <Attachment state="error" className="w-full flex-nowrap px-2">
        <AttachmentMedia><ImageIcon aria-hidden="true" /></AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>素材图片.png</AttachmentTitle>
          <AttachmentDescription>上传失败，请重试</AttachmentDescription>
        </AttachmentContent>
      </Attachment>
    </AttachmentGroup>
  ),
};

export const WorkExample: StoryObj = {
  name: 'Work 对话示例',
  render: () => (
    <WorkConversationExample scenario="attachment">
      <MessageAttachments attachments={[{ id: "notes", name: "会议纪要.pdf", size: "2.4 MB", kind: "document", pages: 2 }]} />
    </WorkConversationExample>
  ),
};
