import { cn } from '../../lib/cn'
import { Badge } from './Badge'

interface Plan {
  name: string
  highlighted?: boolean
}

interface Feature {
  name: string
  values: (boolean | string)[]
}

interface ComparisonTableProps {
  plans: Plan[]
  features: Feature[]
  className?: string
}

const CheckIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <path d="M4 8l3 3L12 5" stroke="var(--color-success)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

const CrossIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <path d="M5 5l6 6M11 5l-6 6" stroke="var(--color-muted)" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
)

/**
 * Feature comparison grid with checkmarks — for pricing pages.
 *
 * @example
 * <ComparisonTable
 *   plans={[{ name: 'Free' }, { name: 'Pro', highlighted: true }, { name: 'Enterprise' }]}
 *   features={[
 *     { name: 'Members', values: ['10', 'Unlimited', 'Unlimited'] },
 *     { name: 'Analytics', values: [false, true, true] },
 *     { name: 'API access', values: [false, false, true] },
 *   ]}
 * />
 */
export function ComparisonTable({ plans, features, className }: ComparisonTableProps) {
  return (
    <div className={cn('overflow-x-auto', className)}>
      <table className="w-full border-collapse">
        {/* Header */}
        <thead>
          <tr>
            <th className="text-left text-(length:--font-size-body-xs) font-semibold text-primary py-4 pr-4 w-[200px]">
              Feature
            </th>
            {plans.map((plan) => (
              <th key={plan.name} className={cn('text-center py-4 px-4 min-w-[120px]', plan.highlighted && 'bg-brand-soft/30 rounded-t-lg')}>
                <div className="flex flex-col items-center gap-1">
                  <span className="text-(length:--font-size-body-xs) font-bold text-primary">{plan.name}</span>
                  {plan.highlighted && <Badge color="brand" size="sm">Popular</Badge>}
                </div>
              </th>
            ))}
          </tr>
        </thead>
        {/* Body */}
        <tbody>
          {features.map((feature) => (
            <tr key={feature.name} className="border-t border-border">
              <td className="text-(length:--font-size-small) text-secondary py-3 pr-4">{feature.name}</td>
              {feature.values.map((val, i) => (
                <td key={i} className={cn('text-center py-3 px-4', plans[i]?.highlighted && 'bg-brand-soft/30')}>
                  {typeof val === 'boolean' ? (
                    val ? <span className="inline-flex justify-center"><CheckIcon /></span> : <span className="inline-flex justify-center"><CrossIcon /></span>
                  ) : (
                    <span className="text-(length:--font-size-small) font-medium text-primary">{val}</span>
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
