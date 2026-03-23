import { type ButtonHTMLAttributes, type AnchorHTMLAttributes, type ReactNode } from 'react'
import { cn } from '../../lib/cn'

const variants = {
  primary:
    'bg-brand hover:bg-brand-hover text-white shadow-(--shadow-btn) hover:shadow-(--shadow-btn-hover)',
  secondary:
    'bg-(--color-bg) text-primary border-[1.5px] border-border-strong hover:border-brand hover:text-brand',
  ghost:
    'bg-transparent text-secondary hover:text-primary hover:bg-bg-subtle',
  danger:
    'bg-red-500 hover:bg-red-600 text-white shadow-[0_2px_8px_rgba(239,68,68,0.25)]',
} as const

const sizes = {
  sm: 'text-sm py-(--space-2) px-(--space-4)',
  md: 'text-(length:--font-size-body) py-(--space-3) px-(--space-6)',
  lg: 'text-(length:--font-size-body) py-(--space-4) px-(--space-8)',
} as const

type Variant = keyof typeof variants
type Size = keyof typeof sizes

interface ButtonBaseProps {
  variant?: Variant
  size?: Size
  pill?: boolean
  icon?: ReactNode
  children: ReactNode
  className?: string
}

type ButtonAsButton = ButtonBaseProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof ButtonBaseProps> & {
    as?: 'button'
    href?: never
  }

type ButtonAsAnchor = ButtonBaseProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof ButtonBaseProps> & {
    as: 'a'
    href: string
  }

export type ButtonProps = ButtonAsButton | ButtonAsAnchor

/**
 * Versatile button component with variant, size, and shape options.
 *
 * Renders as `<button>` by default, or `<a>` when `as="a"` is passed.
 *
 * @example
 * <Button variant="primary" size="lg" pill>Get started</Button>
 * <Button variant="secondary" size="md">Learn more</Button>
 * <Button as="a" href="/login" variant="ghost" size="sm">Login</Button>
 */
export function Button({
  variant = 'primary',
  size = 'md',
  pill = true,
  icon,
  children,
  className,
  ...props
}: ButtonProps) {
  const isDisabled = 'disabled' in props && props.disabled

  const classes = cn(
    'inline-flex items-center justify-center gap-2 font-semibold transition-all duration-(--duration-moderate) cursor-pointer',
    variants[variant],
    sizes[size],
    pill ? 'rounded-(--radius-pill)' : 'rounded-(--radius-inner-sm)',
    isDisabled
      ? 'opacity-(--opacity-disabled) cursor-not-allowed pointer-events-none'
      : 'hover:-translate-y-0.5',
    className
  )

  if ('as' in props && props.as === 'a') {
    const { as: _, ...anchorProps } = props as ButtonAsAnchor
    return (
      <a className={classes} aria-disabled={isDisabled || undefined} {...anchorProps}>
        {icon}
        {children}
      </a>
    )
  }

  const { as: _, ...buttonProps } = props as ButtonAsButton
  return (
    <button className={classes} {...buttonProps}>
      {icon}
      {children}
    </button>
  )
}
