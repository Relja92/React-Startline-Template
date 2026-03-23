import { cn } from '../../lib/cn'

interface Step {
  label: string
  description?: string
}

interface StepperProps {
  steps: Step[]
  currentStep: number
  orientation?: 'horizontal' | 'vertical'
  className?: string
}

/**
 * Multi-step progress indicator for wizards and onboarding flows.
 *
 * @example
 * <Stepper
 *   currentStep={1}
 *   steps={[
 *     { label: 'Account', description: 'Create your account' },
 *     { label: 'Profile', description: 'Set up your profile' },
 *     { label: 'Complete', description: 'All done!' },
 *   ]}
 * />
 */
export function Stepper({ steps, currentStep, orientation = 'horizontal', className }: StepperProps) {
  if (orientation === 'vertical') {
    return (
      <div className={cn('flex flex-col', className)}>
        {steps.map((step, i) => {
          const status = i < currentStep ? 'complete' : i === currentStep ? 'active' : 'upcoming'
          return (
            <div key={i} className="flex gap-3">
              <div className="flex flex-col items-center">
                <StepCircle index={i} status={status} />
                {i < steps.length - 1 && (
                  <div className={cn('w-0.5 flex-1 min-h-[32px] my-1', status === 'complete' ? 'bg-brand' : 'bg-border')} />
                )}
              </div>
              <div className="pb-6">
                <div className={cn('text-(length:--font-size-body-xs) font-medium', status === 'active' ? 'text-primary' : status === 'complete' ? 'text-brand' : 'text-muted')}>
                  {step.label}
                </div>
                {step.description && (
                  <div className="text-(length:--font-size-small) text-secondary mt-0.5">{step.description}</div>
                )}
              </div>
            </div>
          )
        })}
      </div>
    )
  }

  return (
    <div className={cn('flex items-center', className)}>
      {steps.map((step, i) => {
        const status = i < currentStep ? 'complete' : i === currentStep ? 'active' : 'upcoming'
        return (
          <div key={i} className="flex items-center flex-1 last:flex-initial">
            <div className="flex flex-col items-center gap-1.5">
              <StepCircle index={i} status={status} />
              <div className={cn('text-(length:--font-size-tag) font-medium whitespace-nowrap', status === 'active' ? 'text-primary' : status === 'complete' ? 'text-brand' : 'text-muted')}>
                {step.label}
              </div>
            </div>
            {i < steps.length - 1 && (
              <div className={cn('flex-1 h-0.5 mx-3 mt-[-18px]', status === 'complete' ? 'bg-brand' : 'bg-border')} />
            )}
          </div>
        )
      })}
    </div>
  )
}

function StepCircle({ index, status }: { index: number; status: 'complete' | 'active' | 'upcoming' }) {
  return (
    <div
      className={cn(
        'w-8 h-8 rounded-full flex items-center justify-center text-(length:--font-size-tag) font-semibold flex-shrink-0 transition-all duration-(--duration-moderate)',
        status === 'complete' && 'bg-brand text-white',
        status === 'active' && 'bg-brand text-white shadow-(--shadow-btn)',
        status === 'upcoming' && 'bg-bg-subtle text-muted border border-border'
      )}
    >
      {status === 'complete' ? (
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
          <path d="M3 7l3 3L11 4" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ) : (
        index + 1
      )}
    </div>
  )
}
