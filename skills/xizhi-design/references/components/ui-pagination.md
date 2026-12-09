# Pagination · 分页

<!-- 由 bun scripts/generate-skill-component-reference.ts 生成。内容来源为 src/docs/components.ts。 -->

[返回组件索引](../components.md)

为多页列表提供页码导航。

**关键 API**　将总条数除以每页条数并向上取整得到总页数。使用 PaginationLink 的 isActive 标记当前页，在首页和末页分别禁用上一页和下一页。切换每页条数时将页码重置为 1，由应用根据页码和每页条数加载数据。

先在宿主加载 `@xizhidev/design/styles.css` 和所选主题。用已安装版本的导出与类型确认示例，并按业务接入数据、回调和运行时。

```tsx
import { useState } from 'react';
import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious, Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@xizhidev/design';

export function Example() {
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
```

[Storybook · ui-pagination](http://localhost:6007/?path=/docs/ui-pagination--docs)
