import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious, Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../src/index.js';

export default { id: 'ui-pagination', title: '基础组件/Pagination', component: Pagination, tags: ['autodocs', '!dev'], parameters: { docs: { description: { component: '为列表提供页码和上一页、下一页操作。当前页通过 `isActive` 标记。' } } } } satisfies Meta<typeof Pagination>;

function PaginationExample() {
  const total = 15;
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState('10');
  const pageCount = Math.ceil(total / Number(pageSize));
  const pageSizeOptions = ['10', '20', '50'].map((value) => ({ value, label: `${value} / 页` }));

  return (
    <Pagination>
      <PaginationContent>
        <PaginationItem className="mr-1 whitespace-nowrap text-sm">共 {total} 条</PaginationItem>
        <PaginationItem>
          <PaginationPrevious aria-label="上一页" label="" className="size-9 gap-0 p-0" disabled={page === 1} onClick={() => setPage(page - 1)} />
        </PaginationItem>
        {Array.from({ length: pageCount }, (_, index) => index + 1).map((number) => (
          <PaginationItem key={number}>
            <PaginationLink isActive={number === page} onClick={() => setPage(number)}>
              {number}
            </PaginationLink>
          </PaginationItem>
        ))}
        <PaginationItem>
          <PaginationNext aria-label="下一页" label="" className="size-9 gap-0 p-0" disabled={page === pageCount} onClick={() => setPage(page + 1)} />
        </PaginationItem>
        <PaginationItem className="ml-1">
          <Select value={pageSize} items={pageSizeOptions} onValueChange={(value) => {
            if (value === null) return;
            setPageSize(value);
            setPage(1);
          }}>
            <SelectTrigger aria-label="每页条数"><SelectValue /></SelectTrigger>
            <SelectContent>
              {pageSizeOptions.map(({ value, label }) => (
                <SelectItem key={value} value={value}>{label}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}

export const Default: StoryObj = { name: '默认', render: () => <PaginationExample /> };
