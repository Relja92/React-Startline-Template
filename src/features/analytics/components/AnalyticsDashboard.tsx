// ─── Analytics Dashboard ───
// Real data from DummyJSON via atomWithQuery.

import { Grid, StatCard, Card, Badge, Skeleton, Select, DataTable } from '@/components/ui'
import { formatCurrency } from '@startline/shared'
import { useAnalyticsOverview, useProducts, useDateRangePreset } from '../hooks'
import { getTopProducts } from '../api'
import type { DateRangePreset, DummyJsonProduct } from '../types'

export function AnalyticsDashboard() {
  const { data: overview, isLoading } = useAnalyticsOverview()
  const { data: productsData } = useProducts()
  const [preset, setPreset] = useDateRangePreset()

  const topProducts = productsData ? getTopProducts(productsData.products, 5) : []

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-(length:--font-size-card-title-lg) font-bold text-primary">Analytics</h2>
        <Select
          value={preset}
          onChange={(e) => setPreset(e.currentTarget.value as DateRangePreset)}
          options={[
            { value: '7d', label: 'Last 7 days' },
            { value: '30d', label: 'Last 30 days' },
            { value: '90d', label: 'Last 90 days' },
          ]}
          wrapperClassName="w-40"
        />
      </div>

      {isLoading ? (
        <Grid cols={4} gap="sm">
          {[1, 2, 3, 4].map((i) => <Skeleton key={i} className="h-[90px] w-full rounded-(--radius-inner)" />)}
        </Grid>
      ) : overview ? (
        <Grid cols={4} gap="sm">
          <StatCard label="Total Revenue" value={formatCurrency(overview.totalRevenue)} change="+23%" trend="up" />
          <StatCard label="Total Orders" value={String(overview.totalOrders)} change="+12%" trend="up" />
          <StatCard label="Avg Rating" value={overview.avgRating.toFixed(1)} change="+0.3" trend="up" />
          <StatCard label="Products" value={String(overview.totalProducts)} trend="neutral" />
        </Grid>
      ) : null}

      {/* Top Products */}
      <Card padding="none">
        <div className="px-5 py-4 border-b border-border flex items-center justify-between">
          <h3 className="text-(length:--font-size-body-xs) font-semibold text-primary">Top Rated Products</h3>
          <Badge color="brand" size="sm">DummyJSON</Badge>
        </div>
        {topProducts.length > 0 ? (
          <DataTable
            columns={[
              {
                key: 'title', header: 'Product',
                render: (row) => {
                  const p = row as unknown as DummyJsonProduct
                  return (
                    <div className="flex items-center gap-2.5">
                      <img src={p.thumbnail} alt={p.title} className="w-8 h-8 rounded object-cover" />
                      <span className="font-medium text-primary truncate">{p.title}</span>
                    </div>
                  )
                },
              },
              {
                key: 'category', header: 'Category',
                render: (row) => <Badge color="neutral" size="sm">{(row as unknown as DummyJsonProduct).category}</Badge>,
              },
              {
                key: 'price', header: 'Price', align: 'right',
                render: (row) => <span className="font-medium text-primary">{formatCurrency((row as unknown as DummyJsonProduct).price)}</span>,
              },
              {
                key: 'rating', header: 'Rating', align: 'right',
                render: (row) => {
                  const r = (row as unknown as DummyJsonProduct).rating
                  return <span className={r >= 4.5 ? 'text-success font-medium' : 'text-secondary'}>{r.toFixed(1)} ★</span>
                },
              },
              {
                key: 'stock', header: 'Stock', align: 'right',
                render: (row) => {
                  const s = (row as unknown as DummyJsonProduct).stock
                  return <Badge color={s > 50 ? 'success' : s > 10 ? 'warning' : 'neutral'} size="sm">{s}</Badge>
                },
              },
            ]}
            data={topProducts as unknown as Record<string, unknown>[]}
            className="border-0 rounded-none"
          />
        ) : (
          <div className="p-4"><Skeleton className="h-[200px] w-full rounded-(--radius-inner)" /></div>
        )}
      </Card>
    </div>
  )
}
