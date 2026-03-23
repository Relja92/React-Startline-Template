import { type ReactNode } from 'react'
import { cn } from '../../lib/cn'

interface HeroSectionProps {
  badge?: ReactNode
  title: string
  subtitle?: string
  actions?: ReactNode
  image?: ReactNode
  align?: 'center' | 'left'
  className?: string
}

/**
 * Reusable hero section with title, subtitle, CTA, and optional image.
 *
 * @example
 * <HeroSection
 *   badge={<Badge>New</Badge>}
 *   title="Build something great"
 *   subtitle="Start your next project with Startline."
 *   actions={<ButtonGroup><Button>Get started</Button></ButtonGroup>}
 *   image={<MockupImage />}
 * />
 */
export function HeroSection({ badge, title, subtitle, actions, image, align = 'center', className }: HeroSectionProps) {
  if (image && align === 'left') {
    return (
      <section className={cn('py-20 md:py-28', className)}>
        <div className="max-w-(--size-container) mx-auto px-7 flex flex-col lg:flex-row items-center gap-12">
          <div className="flex-1">
            {badge && <div className="mb-4">{badge}</div>}
            <h1 className="text-(length:--font-size-hero-mobile) md:text-(length:--font-size-hero) font-extrabold text-primary leading-none tracking-tighter mb-6">
              {title}
            </h1>
            {subtitle && <p className="text-(length:--font-size-body-lg) text-secondary leading-relaxed mb-8 max-w-xl">{subtitle}</p>}
            {actions}
          </div>
          <div className="flex-1">{image}</div>
        </div>
      </section>
    )
  }

  return (
    <section className={cn('py-20 md:py-28', className)}>
      <div className="max-w-(--size-container) mx-auto px-7">
        <div className="max-w-3xl mx-auto text-center">
          {badge && <div className="mb-6">{badge}</div>}
          <h1 className="text-(length:--font-size-hero-mobile) md:text-(length:--font-size-hero) font-extrabold text-primary leading-none tracking-tighter mb-6">
            {title}
          </h1>
          {subtitle && <p className="text-(length:--font-size-body-lg) text-secondary leading-relaxed max-w-2xl mx-auto mb-10">{subtitle}</p>}
          {actions}
        </div>
        {image && <div className="mt-16 max-w-4xl mx-auto">{image}</div>}
      </div>
    </section>
  )
}
