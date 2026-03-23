import { type ReactNode } from 'react'
import { cn } from '../../lib/cn'
import { IconBox } from './IconBox'
import { LinkArrow } from './LinkArrow'

interface FeatureCardProps {
  icon: ReactNode
  title: string
  description: string
  link?: { label: string; href: string }
  iconColor?: 'brand' | 'success' | 'warning' | 'purple' | 'neutral'
  hover?: 'glow' | 'lift' | 'both'
  className?: string
}

/**
 * Feature card with icon, title, description, and optional link.
 *
 * @example
 * <FeatureCard
 *   icon={<UsersIcon />}
 *   title="Membership Management"
 *   description="Create tiered memberships with custom perks."
 *   link={{ label: 'Learn more', href: '/features' }}
 * />
 */
export function FeatureCard({ icon, title, description, link, iconColor = 'brand', hover = 'glow', className }: FeatureCardProps) {
  const hoverCls =
    hover === 'glow' ? 'hover:border-brand hover:shadow-(--shadow-card-hover)' :
    hover === 'lift' ? 'hover:-translate-y-1 hover:shadow-(--shadow-lg)' :
    'hover:-translate-y-1 hover:border-brand hover:shadow-(--shadow-card-hover)'

  return (
    <div className={cn('group bg-(--color-bg) border border-border rounded-(--radius-card) p-6 transition-all duration-(--duration-moderate)', hoverCls, className)}>
      <IconBox size="lg" color={iconColor} hoverable className="mb-4">
        {icon}
      </IconBox>
      <h3 className="text-(length:--font-size-card-title-sm) font-bold text-primary mb-2">{title}</h3>
      <p className="text-(length:--font-size-small) text-secondary leading-relaxed mb-4">{description}</p>
      {link && <LinkArrow href={link.href}>{link.label}</LinkArrow>}
    </div>
  )
}
