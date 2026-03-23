import {
  Grid, StatCard, Card, Badge, Skeleton, Select, DataTable, Progress,
  LineChart, BarChart, DonutChart,
} from '@/components/ui'
import { formatCurrency } from '@startline/shared'
import { useAnalyticsOverview, useProducts, useDateRangePreset } from '@/features/analytics/hooks'
import { getTopProducts } from '@/features/analytics/api'
import type { DateRangePreset, DummyJsonProduct } from '@/features/analytics/types'

// ─── Page ───

export default function AdminAnalytics() {
  const { data: overview, isLoading } = useAnalyticsOverview()
  const { data: productsData } = useProducts()
  const [preset, setPreset] = useDateRangePreset()

  const topProducts = productsData ? getTopProducts(productsData.products, 8) : []

  // Build chart data from real products
  const categoryData = productsData
    ? Object.entries(
        productsData.products.reduce<Record<string, number>>((acc, p) => {
          acc[p.category] = (acc[p.category] ?? 0) + 1
          return acc
        }, {})
      )
        .sort((a, b) => b[1] - a[1])
        .slice(0, 6)
        .map(([ label, value ]) => ({ label, value }))
    : []

  const priceDistribution = productsData
    ? [
        { label: '$0-50', value: productsData.products.filter((p) => p.price < 50).length, color: 'var(--color-brand)' },
        { label: '$50-100', value: productsData.products.filter((p) => p.price >= 50 && p.price < 100).length, color: 'var(--color-purple)' },
        { label: '$100-500', value: productsData.products.filter((p) => p.price >= 100 && p.price < 500).length, color: 'var(--color-success)' },
        { label: '$500+', value: productsData.products.filter((p) => p.price >= 500).length, color: 'var(--color-warning)' },
      ]
    : []

  const ratingTrend = productsData
    ? productsData.products.slice(0, 10).map((p, i) => ({
        label: `#${i + 1}`,
        value: Math.round(p.rating * 100) / 100,
      }))
    : []

  const stockByCategory = productsData
    ? Object.entries(
        productsData.products.reduce<Record<string, number>>((acc, p) => {
          acc[p.category] = (acc[p.category] ?? 0) + p.stock
          return acc
        }, {})
      )
        .sort((a, b) => b[1] - a[1])
        .slice(0, 5)
    : []

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-(length:--font-size-feature-title) font-bold text-primary">Analytics</h1>
          <p className="text-(length:--font-size-small) text-secondary mt-0.5">Real-time data from DummyJSON API — products, ratings, and inventory.</p>
        </div>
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

      {/* KPIs */}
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

      {/* Charts row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Line chart — Rating trend */}
        <Card padding="md">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-(length:--font-size-body-xs) font-semibold text-primary">Product Rating Trend</h3>
            <Badge color="brand" size="sm">Live</Badge>
          </div>
          {ratingTrend.length > 0 ? (
            <LineChart data={ratingTrend} />
          ) : (
            <Skeleton className="h-[160px] w-full rounded-(--radius-inner)" />
          )}
        </Card>

        {/* Bar chart — Categories */}
        <Card padding="md">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-(length:--font-size-body-xs) font-semibold text-primary">Products by Category</h3>
            <Badge color="neutral" size="sm">{categoryData.length} categories</Badge>
          </div>
          {categoryData.length > 0 ? (
            <BarChart data={categoryData} />
          ) : (
            <Skeleton className="h-[180px] w-full rounded-(--radius-inner)" />
          )}
        </Card>
      </div>

      {/* Charts row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Donut — Price distribution */}
        <Card padding="md">
          <h3 className="text-(length:--font-size-body-xs) font-semibold text-primary mb-4">Price Distribution</h3>
          {priceDistribution.length > 0 ? (
            <DonutChart segments={priceDistribution} />
          ) : (
            <Skeleton className="h-[140px] w-full rounded-(--radius-inner)" />
          )}
        </Card>

        {/* Stock levels */}
        <Card padding="md">
          <h3 className="text-(length:--font-size-body-xs) font-semibold text-primary mb-4">Stock by Category</h3>
          <div className="space-y-3">
            {stockByCategory.length > 0 ? stockByCategory.map(([cat, stock]) => {
              const maxStock = stockByCategory[0][1] as number
              return (
                <div key={cat}>
                  <div className="flex justify-between text-(length:--font-size-small) mb-1">
                    <span className="text-secondary capitalize">{cat}</span>
                    <span className="font-medium text-primary">{stock as number}</span>
                  </div>
                  <Progress value={(stock as number)} max={maxStock as number} size="sm" color={(stock as number) > 200 ? 'success' : (stock as number) > 100 ? 'brand' : 'warning'} />
                </div>
              )
            }) : (
              <Skeleton className="h-[140px] w-full rounded-(--radius-inner)" />
            )}
          </div>
        </Card>

        {/* Summary stats */}
        <Card padding="md">
          <h3 className="text-(length:--font-size-body-xs) font-semibold text-primary mb-4">Quick Stats</h3>
          {productsData ? (
            <div className="space-y-4">
              {[
                { label: 'Total Products', value: String(productsData.total) },
                { label: 'Avg Price', value: formatCurrency(productsData.products.reduce((s, p) => s + p.price, 0) / productsData.products.length) },
                { label: 'Highest Rating', value: `${Math.max(...productsData.products.map((p) => p.rating)).toFixed(1)} ★` },
                { label: 'Lowest Stock', value: String(Math.min(...productsData.products.map((p) => p.stock))) },
                { label: 'Categories', value: String(new Set(productsData.products.map((p) => p.category)).size) },
              ].map((s) => (
                <div key={s.label} className="flex items-center justify-between py-1 border-b border-border last:border-0">
                  <span className="text-(length:--font-size-small) text-secondary">{s.label}</span>
                  <span className="text-(length:--font-size-body-xs) font-medium text-primary">{s.value}</span>
                </div>
              ))}
            </div>
          ) : (
            <Skeleton className="h-[180px] w-full rounded-(--radius-inner)" />
          )}
        </Card>
      </div>

      {/* Products table */}
      <Card padding="none">
        <div className="px-5 py-4 border-b border-border flex items-center justify-between">
          <h3 className="text-(length:--font-size-body-xs) font-semibold text-primary">Top Rated Products</h3>
          <Badge color="brand" size="sm">DummyJSON</Badge>
        </div>
        {topProducts.length > 0 ? (
          <DataTable
            columns={[
              {
                key: 'title', header: 'Product', minWidth: '200px',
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
              { key: 'category', header: 'Category', render: (row) => <Badge color="neutral" size="sm">{(row as unknown as DummyJsonProduct).category}</Badge> },
              { key: 'price', header: 'Price', align: 'right', render: (row) => <span className="font-medium text-primary">{formatCurrency((row as unknown as DummyJsonProduct).price)}</span> },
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
