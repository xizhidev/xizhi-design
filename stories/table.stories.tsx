import type { Meta, StoryObj } from '@storybook/react';
import { Badge, Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from '../src/index.js';

const files = [
  { name: '设计规范.pdf', type: '文档', owner: '林晨', date: '11 月 6 日', size: '357 KB' },
  { name: '工作台截图.png', type: '图片', owner: '林晨', date: '11 月 6 日', size: '204 KB' },
  { name: '资料清单.xlsx', type: '表格', owner: '苏宁', date: '11 月 5 日', size: '681 KB' },
  { name: '产品演示.mp4', type: '视频', owner: '陈遥', date: '11 月 4 日', size: '19 MB' },
  { name: '交付说明.md', type: '文档', owner: '陈遥', date: '11 月 4 日', size: '12 KB' },
];

function ResourceTable({ variant }: { variant: 'bordered' | 'borderless' }) {
  return (
    <div className="w-full max-w-3xl">
      <Table variant={variant} aria-label="资料清单" className="min-w-120 [&_th]:px-3 [&_td]:px-3">
        <TableHeader className="bg-muted">
          <TableRow>
            <TableHead scope="col">名称</TableHead>
            <TableHead scope="col">类型</TableHead>
            <TableHead scope="col">更新人</TableHead>
            <TableHead scope="col">更新时间</TableHead>
            <TableHead scope="col" className="text-right">大小</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {files.map(({ name, type, owner, date, size }) => (
            <TableRow key={name}>
              <TableCell className="font-medium">{name}</TableCell>
              <TableCell><Badge variant="subtle">{type}</Badge></TableCell>
              <TableCell>{owner}</TableCell>
              <TableCell>{date}</TableCell>
              <TableCell className="text-right tabular-nums">{size}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}

const meta = {
  id: 'ui-table',
  title: '基础组件/Table',
  component: Table,
  tags: ['autodocs', '!dev'],
  argTypes: { variant: { options: ['borderless', 'bordered'], table: { defaultValue: { summary: 'borderless' } } } },
} satisfies Meta<typeof Table>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Bordered: Story = { name: '带边框', render: () => <ResourceTable variant="bordered" /> };
export const Borderless: Story = { name: '无外边框', render: () => <ResourceTable variant="borderless" /> };
