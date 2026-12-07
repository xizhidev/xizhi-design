import { ChevronLeft, ChevronRight, MoreHorizontal } from 'lucide-react'
import type { ButtonHTMLAttributes, HTMLAttributes, ReactNode } from 'react'

import { Button } from './button.js'
import { cn } from '../lib/cn.js'

export function Pagination({ className, ...props }: HTMLAttributes<HTMLElement>) {
  return <nav aria-label="分页" data-slot="pagination" className={cn('flex items-center justify-center', className)} {...props} />
}

export function PaginationContent({ className, ...props }: HTMLAttributes<HTMLUListElement>) {
  return <ul data-slot="pagination-content" className={cn('flex items-center gap-1', className)} {...props} />
}

export function PaginationItem({ className, ...props }: HTMLAttributes<HTMLLIElement>) {
  return <li data-slot="pagination-item" className={cn('list-none', className)} {...props} />
}

type PaginationLinkProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  isActive?: boolean
  children: ReactNode
}

export function PaginationLink({ className, isActive, children, ...props }: PaginationLinkProps) {
  return (
    <Button
      type="button"
      size="icon"
      variant={isActive ? 'outline' : 'ghost'}
      aria-current={isActive ? 'page' : undefined}
      data-slot="pagination-link"
      data-active={isActive || undefined}
      className={cn('size-9', className)}
      {...props}
    >
      {children}
    </Button>
  )
}

type PaginationEdgeProps = Omit<PaginationLinkProps, 'children' | 'isActive'> & {
  label?: string
}

export function PaginationPrevious({ label = '上一页', className, ...props }: PaginationEdgeProps) {
  return (
    <Button type="button" variant="ghost" data-slot="pagination-previous" className={cn('h-9 gap-1 px-3', className)} {...props}>
      <ChevronLeft aria-hidden="true" className="size-4" />
      <span>{label}</span>
    </Button>
  )
}

export function PaginationNext({ label = '下一页', className, ...props }: PaginationEdgeProps) {
  return (
    <Button type="button" variant="ghost" data-slot="pagination-next" className={cn('h-9 gap-1 px-3', className)} {...props}>
      <span>{label}</span>
      <ChevronRight aria-hidden="true" className="size-4" />
    </Button>
  )
}

export function PaginationEllipsis({ className, ...props }: HTMLAttributes<HTMLSpanElement>) {
  return (
    <span aria-hidden="true" data-slot="pagination-ellipsis" className={cn('flex size-9 items-center justify-center', className)} {...props}>
      <MoreHorizontal className="size-4" />
      <span className="sr-only">更多页面</span>
    </span>
  )
}

export function paginationPages(current: number, total: number): Array<number | 'ellipsis'> {
  if (total <= 7) return Array.from({ length: total }, (_, index) => index + 1)
  if (current <= 4) return [1, 2, 3, 4, 5, 'ellipsis', total]
  if (current >= total - 3) return [1, 'ellipsis', total - 4, total - 3, total - 2, total - 1, total]
  return [1, 'ellipsis', current - 1, current, current + 1, 'ellipsis', total]
}
