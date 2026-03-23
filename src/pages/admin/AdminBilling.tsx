import {
  Card, Grid, StatCard, Badge, DataTable, Button, Divider, Progress,
} from '@/components/ui'
import { formatCurrency } from '@startline/shared'

const invoices = [
  { id: 'INV-0042', customer: 'Alex Johnson', amount: 2999, status: 'paid', date: 'Mar 20' },
  { id: 'INV-0041', customer: 'Sarah Chen', amount: 9900, status: 'paid', date: 'Mar 18' },
  { id: 'INV-0040', customer: 'Mike Ross', amount: 899, status: 'pending', date: 'Mar 15' },
  { id: 'INV-0039', customer: 'Emma Wilson', amount: 2999, status: 'paid', date: 'Mar 12' },
  { id: 'INV-0038', customer: 'James Lee', amount: 899, status: 'failed', date: 'Mar 10' },
  { id: 'INV-0037', customer: 'Sofia Rodriguez', amount: 9900, status: 'paid', date: 'Mar 8' },
]

const statusColors = { paid: 'success' as const, pending: 'warning' as const, failed: 'neutral' as const }

export default function AdminBilling() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-(length:--font-size-feature-title) font-bold text-primary">Billing</h1>
          <p className="text-(length:--font-size-small) text-secondary mt-0.5">Revenue, invoices, and payment history.</p>
        </div>
        <Button size="sm">Export CSV</Button>
      </div>

      <Grid cols={4} gap="sm">
        <StatCard label="MRR" value={formatCurrency(12458)} change="+23%" trend="up" />
        <StatCard label="Total Revenue" value={formatCurrency(148290)} change="+18%" trend="up" />
        <StatCard label="Pending" value={formatCurrency(899)} trend="neutral" />
        <StatCard label="Failed" value={formatCurrency(899)} change="+1" trend="down" />
      </Grid>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card padding="none">
            <div className="flex items-center justify-between px-5 py-4 border-b border-border">
              <h2 className="text-(length:--font-size-body-xs) font-bold text-primary">Recent Invoices</h2>
              <Button variant="ghost" size="sm">View all</Button>
            </div>
            <DataTable
              columns={[
                { key: 'id', header: 'Invoice', render: (row) => <span className="font-mono text-primary font-medium">{(row as Record<string, unknown>).id as string}</span> },
                { key: 'customer', header: 'Customer', render: (row) => <span className="font-medium text-primary">{(row as Record<string, unknown>).customer as string}</span> },
                {
                  key: 'amount', header: 'Amount', align: 'right',
                  render: (row) => <span className="font-medium text-primary">{formatCurrency(((row as Record<string, unknown>).amount as number) / 100)}</span>,
                },
                {
                  key: 'status', header: 'Status',
                  render: (row) => {
                    const s = (row as Record<string, unknown>).status as string
                    return <Badge color={statusColors[s as keyof typeof statusColors]} size="sm">{s.charAt(0).toUpperCase() + s.slice(1)}</Badge>
                  },
                },
                { key: 'date', header: 'Date', align: 'right' },
              ]}
              data={invoices as unknown as Record<string, unknown>[]}
              className="border-0 rounded-none"
            />
          </Card>
        </div>

        <Card padding="md">
          <h3 className="text-(length:--font-size-body-xs) font-semibold text-primary mb-4">Revenue Breakdown</h3>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-(length:--font-size-small) mb-1">
                <span className="text-secondary">Pro Plan</span>
                <span className="font-medium text-primary">68%</span>
              </div>
              <Progress value={68} size="sm" color="brand" />
            </div>
            <div>
              <div className="flex justify-between text-(length:--font-size-small) mb-1">
                <span className="text-secondary">Enterprise</span>
                <span className="font-medium text-primary">24%</span>
              </div>
              <Progress value={24} size="sm" color="purple" />
            </div>
            <div>
              <div className="flex justify-between text-(length:--font-size-small) mb-1">
                <span className="text-secondary">Starter</span>
                <span className="font-medium text-primary">8%</span>
              </div>
              <Progress value={8} size="sm" color="success" />
            </div>
          </div>
          <Divider className="my-4" />
          <div className="flex justify-between">
            <span className="text-(length:--font-size-small) text-secondary">Next payout</span>
            <span className="text-(length:--font-size-body-xs) font-bold text-primary">{formatCurrency(4250)}</span>
          </div>
          <p className="text-(length:--font-size-micro) text-muted mt-1">Scheduled for April 1, 2026</p>
        </Card>
      </div>
    </div>
  )
}
