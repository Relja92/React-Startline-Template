import { useEffect, useRef } from 'react'

const features = [
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--color-brand)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" />
      </svg>
    ),
    title: 'Membership Management',
    desc: 'Create tiered memberships with custom perks, manage subscribers, and build exclusive communities effortlessly.',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--color-brand)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 1v22M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6" />
      </svg>
    ),
    title: 'Recurring Billing',
    desc: 'Automate subscription billing with flexible pricing options, trial periods, and seamless payment processing.',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--color-brand)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
        <polyline points="10 9 9 9 8 9" />
      </svg>
    ),
    title: 'Digital Content Delivery',
    desc: 'Distribute premium content securely — courses, videos, downloads, and exclusive posts for paying members.',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--color-brand)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
        <line x1="8" y1="21" x2="16" y2="21" />
        <line x1="12" y1="17" x2="12" y2="21" />
      </svg>
    ),
    title: 'Team Collaboration',
    desc: 'Invite team members, assign roles, and collaborate on managing your community with powerful admin tools.',
  },
]

export default function Features() {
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
    <section ref={ref} id="product" className="py-20 md:py-24">
      <div className="max-w-(--size-container) mx-auto px-7">
        <div className="text-center mb-14">
          <h2 className="reveal text-(length:--font-size-h2-mobile) md:text-(length:--font-size-h2) font-extrabold text-primary tracking-tight mb-4">
            Everything you need to grow
          </h2>
          <p className="reveal text-(length:--font-size-body) text-secondary max-w-lg mx-auto" style={{ animationDelay: '0.1s' }}>
            Powerful tools designed to help creators build, manage, and monetize their communities.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map((f, i) => (
            <div
              key={f.title}
              className="reveal group bg-(--color-bg) border border-border rounded-(--radius-card) p-6 transition-all duration-(--duration-moderate) hover:border-brand hover:shadow-(--shadow-card-hover)"
              style={{ animationDelay: `${(i + 1) * 0.1}s` }}
            >
              <div className="w-(--size-icon-lg) h-(--size-icon-lg) rounded-(--radius-inner) bg-brand-soft flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-(--duration-moderate)">
                {f.icon}
              </div>
              <h3 className="text-(length:--font-size-card-title-sm) font-bold text-primary mb-2">{f.title}</h3>
              <p className="text-(length:--font-size-small) text-secondary leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
