import { useAtom } from 'jotai'
import {
  Grid, StatCard, Card, Button, Timeline, DataTable, Badge, Progress,
  AnimatedCounter,
} from '@/components/ui'
import { overviewQueryAtom, productsQueryAtom } from '@/features/analytics/store'
import { formatCurrency } from '@startline/shared'
import type { DummyJsonProduct } from '@/features/analytics/types'

export default function AdminDashboard() {
  const [{ data: overview, isPending: loadingOverview }] = useAtom(overviewQueryAtom)
  const [{ data: products }] = useAtom(productsQueryAtom)

  const topProducts = products
    ? [...products.products].sort((a, b) => b.rating - a.rating).slice(0, 5)
    : []

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-(length:--font-size-feature-title) font-bold text-primary">Dashboard</h1>
          <p className="text-(length:--font-size-small) text-secondary mt-0.5">Welcome back. Here's what's happening today.</p>
        </div>
        <Button size="sm">Export Report</Button>
      </div>

      {/* KPIs */}
      <Grid cols={4} gap="sm">
        {loadingOverview ? (
          <>
            {[1, 2, 3, 4].map((i) => <Card key={i} padding="md"><div className="h-16 animate-pulse bg-(--color-bg-subtle) rounded" /></Card>)}
          </>
        ) : overview ? (
          <>
            <StatCard label="Total Revenue" value={formatCurrency(overview.totalRevenue)} change="+23%" trend="up" />
            <StatCard label="Total Orders" value={String(overview.totalOrders)} change="+12%" trend="up" />
            <StatCard label="Avg Rating" value={overview.avgRating.toFixed(1)} change="+0.3" trend="up" />
            <StatCard label="Products" value={String(overview.totalProducts)} trend="neutral" />
          </>
        ) : null}
      </Grid>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Top Products */}
        <div className="lg:col-span-2">
          <Card padding="none">
            <div className="flex items-center justify-between px-5 py-4 border-b border-border">
              <h2 className="text-(length:--font-size-body-xs) font-bold text-primary">Top Products</h2>
              <Badge color="brand" size="sm">Live data</Badge>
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
                  { key: 'category', header: 'Category', render: (row) => <Badge color="neutral" size="sm">{(row as unknown as DummyJsonProduct).category}</Badge> },
                  { key: 'price', header: 'Price', align: 'right', render: (row) => <span className="font-medium text-primary">{formatCurrency((row as unknown as DummyJsonProduct).price)}</span> },
                  {
                    key: 'rating', header: 'Rating', align: 'right',
                    render: (row) => {
                      const r = (row as unknown as DummyJsonProduct).rating
                      return <span className={r >= 4.5 ? 'text-success font-medium' : 'text-secondary'}>{r.toFixed(1)} ★</span>
                    },
                  },
                ]}
                data={topProducts as unknown as Record<string, unknown>[]}
                className="border-0 rounded-none"
              />
            ) : (
              <div className="p-8 text-center text-sm text-muted">Loading...</div>
            )}
          </Card>
        </div>

        {/* Activity */}
        <Card padding="none">
          <div className="px-5 py-4 border-b border-border">
            <h2 className="text-(length:--font-size-body-xs) font-bold text-primary">Recent Activity</h2>
          </div>
          <div className="p-5">
            <Timeline items={[
              { title: 'New user registered', description: 'alex@example.com', date: '5m ago', color: 'success' },
              { title: 'Order #1042 completed', description: '$149.99', date: '23m ago', color: "brand" },
              { title: 'Content published', description: '"Getting Started" guide', date: '1h ago', color: 'purple' },
              { title: 'Team member invited', description: 'sarah@example.com', date: '2h ago', color: "brand" },
              { title: 'System update', description: 'v2.4.0 deployed', date: '5h ago', color: 'neutral' },
            ]} />
          </div>
        </Card>
      </div>

      {/* Bottom row */}
      <Grid cols={3} gap="md">
        <Card padding="md">
          <h3 className="text-(length:--font-size-body-xs) font-semibold text-primary mb-4">Storage</h3>
          <div className="text-center mb-3">
            <span className="text-(length:--font-size-h3) font-extrabold text-primary">
              <AnimatedCounter value={67} suffix="%" />
            </span>
            <p className="text-(length:--font-size-small) text-muted">6.7 GB of 10 GB used</p>
          </div>
          <Progress value={67} color="brand" size="md" />
        </Card>

        <Card padding="md">
          <h3 className="text-(length:--font-size-body-xs) font-semibold text-primary mb-4">Quick Actions</h3>
          <div className="space-y-2">
            {['Create User', 'New Content', 'View Reports', 'Invite Member'].map((action) => (
              <button key={action} className="w-full flex items-center gap-2 px-3 py-2 rounded-lg border border-border text-(length:--font-size-small) text-secondary hover:bg-(--color-bg-hover) hover:text-primary transition-colors text-left">
                {action}
              </button>
            ))}
          </div>
        </Card>

        <Card padding="md">
          <h3 className="text-(length:--font-size-body-xs) font-semibold text-primary mb-4">System Status</h3>
          <div className="space-y-3">
            {[
              { name: 'API Server', status: 'Operational', color: 'success' as const },
              { name: 'Database', status: 'Operational', color: 'success' as const },
              { name: 'CDN', status: 'Operational', color: 'success' as const },
              { name: 'Email Service', status: 'Degraded', color: 'warning' as const },
            ].map((s) => (
              <div key={s.name} className="flex items-center justify-between">
                <span className="text-(length:--font-size-small) text-secondary">{s.name}</span>
                <Badge color={s.color} size="sm">{s.status}</Badge>
              </div>
            ))}
          </div>
        </Card>
      </Grid>
    </div>
  )
}
