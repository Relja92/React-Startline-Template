import { type ReactNode, type HTMLAttributes, type TdHTMLAttributes, type ThHTMLAttributes } from 'react'
import { cn } from '../../lib/cn'

/**
 * Composable table primitives for manual table construction.
 * Use DataTable for config-driven tables; use these for custom layouts.
 *
 * @example
 * <Table>
 *   <TableHeader>
 *     <TableRow><TableHead>Name</TableHead><TableHead>Email</TableHead></TableRow>
 *   </TableHeader>
 *   <TableBody>
 *     <TableRow><TableCell>John</TableCell><TableCell>john@example.com</TableCell></TableRow>
 *   </TableBody>
 * </Table>
 */
export function Table({ children, className, ...props }: HTMLAttributes<HTMLTableElement>) {
  return <table className={cn('w-full border-collapse text-(length:--font-size-caption)', className)} {...props}>{children}</table>
}

export function TableHeader({ children, className, ...props }: HTMLAttributes<HTMLTableSectionElement>) {
  return <thead className={cn('', className)} {...props}>{children}</thead>
}

export function TableBody({ children, className, ...props }: HTMLAttributes<HTMLTableSectionElement>) {
  return <tbody className={cn('', className)} {...props}>{children}</tbody>
}

export function TableRow({ children, className, ...props }: HTMLAttributes<HTMLTableRowElement>) {
  return <tr className={cn('border-b border-border last:border-0 transition-colors hover:bg-bg-alt', className)} {...props}>{children}</tr>
}

export function TableHead({ children, className, ...props }: ThHTMLAttributes<HTMLTableCellElement>) {
  return (
    <th className={cn('text-left text-(length:--font-size-micro) font-semibold text-muted uppercase tracking-(--tracking-label) px-4 py-2.5 bg-bg-alt border-b border-border', className)} {...props}>
      {children}
    </th>
  )
}

export function TableCell({ children, className, ...props }: TdHTMLAttributes<HTMLTableCellElement>) {
  return <td className={cn('px-4 py-3 text-secondary', className)} {...props}>{children}</td>
}

export function TableCaption({ children, className }: { children: ReactNode; className?: string }) {
  return <caption className={cn('text-(length:--font-size-small) text-muted mt-3 text-left', className)}>{children}</caption>
}
