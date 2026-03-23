import { useEffect, useRef } from 'react'

const CheckIcon = () => (
  <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
    <path d="M2 5l2.5 2.5L8 3" stroke="var(--color-brand)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

const BulletList = ({ items }: { items: string[] }) => (
  <ul className="space-y-3">
    {items.map((item) => (
      <li key={item} className="flex items-center gap-3 text-(length:--font-size-body-xs) text-secondary">
        <div className="w-(--size-avatar-sm) h-(--size-avatar-sm) rounded-full bg-brand-soft flex items-center justify-center flex-shrink-0">
          <CheckIcon />
        </div>
        {item}
      </li>
    ))}
  </ul>
)

export default function Showcase() {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-fade-in-up')
          }
        })
      },
      { threshold: 0.1 }
    )
    const els = ref.current?.querySelectorAll('.reveal')
    els?.forEach((el) => observer.observe(el))
    return () => els?.forEach((el) => observer.unobserve(el))
  }, [])

  return (
    <section ref={ref} className="py-20 md:py-24 bg-bg-alt">
      <div className="max-w-(--size-container) mx-auto px-7">
        <div className="text-center mb-16">
          <h2 className="reveal text-(length:--font-size-h2-mobile) md:text-(length:--font-size-h2) font-extrabold text-primary tracking-tight mb-4">
            See how it works
          </h2>
          <p className="reveal text-(length:--font-size-body) text-secondary max-w-lg mx-auto" style={{ animationDelay: '0.1s' }}>
            From content unlocking to tips and subscriptions — everything your community needs.
          </p>
        </div>

        <div className="space-y-20">
          {/* Scene 1: Content Unlocking */}
          <div className="reveal flex flex-col lg:flex-row items-center gap-12" style={{ animationDelay: '0.2s' }}>
            <div className="flex-1 order-2 lg:order-1">
              <div className="inline-flex items-center gap-2 bg-brand-soft text-brand text-(length:--font-size-tag) font-semibold px-3 py-1 rounded-(--radius-pill) mb-4">
                Content Unlocking
              </div>
              <h3 className="text-(length:--font-size-h3-mobile) md:text-(length:--font-size-h3) font-extrabold text-primary tracking-tight mb-4">
                Exclusive content, unlocked instantly
              </h3>
              <p className="text-(length:--font-size-body-md) text-secondary leading-relaxed mb-6">
                Let your audience pay to unlock premium content with a seamless one-click payment experience. Support for Apple Pay, Google Pay, and card payments.
              </p>
              <BulletList items={['One-click payment flow', 'Instant content delivery', 'Multiple payment methods']} />
            </div>
            <div className="flex-1 order-1 lg:order-2">
              <div className="relative bg-(--color-bg) rounded-(--radius-card-lg) border border-border shadow-(--shadow-xl) p-6 max-w-md mx-auto">
                {/* Blurred content preview */}
                <div className="relative rounded-(--radius-inner) overflow-hidden mb-4">
                  <div className="h-48 bg-gradient-to-br from-brand/10 via-purple/10 to-brand/5 flex items-center justify-center">
                    <div className="text-center">
                      <div className="w-14 h-14 rounded-full bg-(--color-bg)/80 backdrop-blur flex items-center justify-center mx-auto mb-3 shadow-(--shadow-sm)">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--color-brand)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                          <path d="M7 11V7a5 5 0 0110 0v4" />
                        </svg>
                      </div>
                      <p className="text-(length:--font-size-caption) font-semibold text-primary">Premium Content</p>
                      <p className="text-(length:--font-size-micro) text-muted">Unlock to view</p>
                    </div>
                  </div>
                </div>
                {/* Payment button */}
                <div className="bg-bg-alt rounded-(--radius-inner) p-4 border border-border">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-(length:--font-size-caption) font-semibold text-primary">Unlock this content</span>
                    <span className="text-(length:--font-size-body-md) font-bold text-brand">$4.99</span>
                  </div>
                  <button className="w-full bg-primary text-white text-(length:--font-size-caption) font-semibold py-2.5 rounded-lg flex items-center justify-center gap-2">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
                      <path d="M17.72 8.2H6.28L3 21h18l-3.28-12.8zM12 2a3 3 0 00-3 3h6a3 3 0 00-3-3z" />
                    </svg>
                    Pay with Apple Pay
                  </button>
                </div>
                {/* Success notification */}
                <div className="absolute -bottom-4 -right-4 bg-(--color-bg) rounded-(--radius-inner) shadow-(--shadow-lg) border border-border px-4 py-2.5 flex items-center gap-2 animate-float-2">
                  <div className="w-6 h-6 rounded-full bg-success/10 flex items-center justify-center">
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                      <path d="M2.5 6l2.5 2.5L9.5 4" stroke="var(--color-success)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <span className="text-(length:--font-size-tag) font-semibold text-success">Content Unlocked!</span>
                </div>
              </div>
            </div>
          </div>

          {/* Scene 2: Tips */}
          <div className="reveal flex flex-col lg:flex-row items-center gap-12" style={{ animationDelay: '0.2s' }}>
            <div className="flex-1">
              <div className="relative max-w-md mx-auto space-y-3">
                {[
                  { name: 'Emma W.', amount: '$25.00', msg: 'Love your content! Keep it up! 🎉', method: 'Visa •••• 4242', color: 'bg-purple/10', textColor: 'text-purple' },
                  { name: 'James K.', amount: '$10.00', msg: 'This helped me so much, thank you!', method: 'Apple Pay', color: 'bg-brand/10', textColor: 'text-brand' },
                  { name: 'Sofia R.', amount: '$50.00', msg: 'Your best video yet! Amazing work 🔥', method: 'Google Pay', color: 'bg-success/10', textColor: 'text-success' },
                ].map((tip, i) => (
                  <div key={i} className={`bg-(--color-bg) rounded-(--radius-inner) border border-border p-4 shadow-(--shadow-sm) transition-all duration-(--duration-moderate) hover:-translate-y-0.5 hover:shadow-(--shadow-md) ${i === 1 ? 'ml-8' : i === 2 ? 'ml-4' : ''}`}>
                    <div className="flex items-center gap-3 mb-2">
                      <div className={`w-(--size-icon-sm) h-(--size-icon-sm) rounded-full ${tip.color} flex items-center justify-center text-(length:--font-size-tag) font-bold ${tip.textColor}`}>
                        {tip.name[0]}
                      </div>
                      <div className="flex-1">
                        <span className="text-(length:--font-size-caption) font-semibold text-primary">{tip.name}</span>
                        <span className="text-(length:--font-size-micro) text-muted ml-2">{tip.method}</span>
                      </div>
                      <span className="text-(length:--font-size-body-md) font-bold text-success">+{tip.amount}</span>
                    </div>
                    <p className="text-(length:--font-size-tag) text-secondary pl-11">{tip.msg}</p>
                  </div>
                ))}
                {/* Total counter */}
                <div className="bg-gradient-to-r from-brand to-brand-hover rounded-(--radius-inner) p-4 text-white text-center">
                  <div className="text-(length:--font-size-tag) opacity-80 mb-1">Total Support Received</div>
                  <div className="text-(length:--font-size-price) font-extrabold">$2,847.50</div>
                </div>
              </div>
            </div>
            <div className="flex-1">
              <div className="inline-flex items-center gap-2 bg-brand-soft text-brand text-(length:--font-size-tag) font-semibold px-3 py-1 rounded-(--radius-pill) mb-4">
                Tips & Support
              </div>
              <h3 className="text-(length:--font-size-h3-mobile) md:text-(length:--font-size-h3) font-extrabold text-primary tracking-tight mb-4">
                Receive tips from your biggest fans
              </h3>
              <p className="text-(length:--font-size-body-md) text-secondary leading-relaxed mb-6">
                Let your community show their appreciation with instant tips. Custom amounts, personalized messages, and multiple payment options.
              </p>
              <BulletList items={['Custom tip amounts', 'Personal messages with tips', 'Instant notifications']} />
            </div>
          </div>

          {/* Scene 3: Subscriptions */}
          <div className="reveal flex flex-col lg:flex-row items-center gap-12" style={{ animationDelay: '0.2s' }}>
            <div className="flex-1 order-2 lg:order-1">
              <div className="inline-flex items-center gap-2 bg-brand-soft text-brand text-(length:--font-size-tag) font-semibold px-3 py-1 rounded-(--radius-pill) mb-4">
                Subscriptions
              </div>
              <h3 className="text-(length:--font-size-h3-mobile) md:text-(length:--font-size-h3) font-extrabold text-primary tracking-tight mb-4">
                Build recurring revenue
              </h3>
              <p className="text-(length:--font-size-body-md) text-secondary leading-relaxed mb-6">
                Create subscription tiers with custom pricing, exclusive perks, and automated billing. Turn your community into a sustainable business.
              </p>
              <BulletList items={['Flexible pricing tiers', 'Automated recurring billing', 'Exclusive member perks']} />
            </div>
            <div className="flex-1 order-1 lg:order-2">
              <div className="relative max-w-sm mx-auto">
                <div className="bg-(--color-bg) rounded-(--radius-card-lg) border border-border shadow-(--shadow-xl) overflow-hidden">
                  {/* Header image */}
                  <div className="h-32 bg-gradient-to-br from-brand via-brand-hover to-purple relative">
                    <div className="absolute inset-0 bg-black/10 backdrop-blur-[1px]" />
                    <div className="absolute bottom-4 left-4">
                      <div className="text-white text-(length:--font-size-micro) font-medium opacity-80">MEMBERSHIP</div>
                    </div>
                  </div>
                  {/* Content */}
                  <div className="p-5">
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="text-(length:--font-size-card-title-lg) font-bold text-primary">VIP Member</h4>
                      <div className="bg-success/10 text-success text-(length:--font-size-nano) font-bold px-2 py-0.5 rounded-(--radius-pill)">ACTIVE</div>
                    </div>
                    <div className="mb-4">
                      <span className="text-(length:--font-size-price) font-extrabold text-primary">$19.99</span>
                      <span className="text-(length:--font-size-caption) text-muted">/month</span>
                    </div>
                    <div className="space-y-2.5 mb-5">
                      {['Access to all premium content', 'Private community channels', 'Monthly live Q&A sessions', 'Early access to new releases', 'Exclusive member badge'].map((perk) => (
                        <div key={perk} className="flex items-center gap-2.5 text-(length:--font-size-caption) text-secondary">
                          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                            <path d="M3 7l3 3L11 4" stroke="var(--color-brand)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                          {perk}
                        </div>
                      ))}
                    </div>
                    <button className="w-full bg-brand hover:bg-brand-hover text-white text-(length:--font-size-body-xs) font-semibold py-3 rounded-(--radius-inner) transition-all duration-(--duration-moderate)">
                      Subscribe Now
                    </button>
                  </div>
                </div>
                {/* VIP Badge floating */}
                <div className="absolute -top-3 -right-3 bg-warning text-white text-(length:--font-size-nano) font-bold px-3 py-1.5 rounded-(--radius-pill) shadow-(--shadow-lg) animate-float-1">
                  ⭐ VIP
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
