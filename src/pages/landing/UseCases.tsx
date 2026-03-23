import { useEffect, useRef } from 'react'

const cases = [
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--color-brand)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="23 7 16 12 23 17 23 7" />
        <rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
      </svg>
    ),
    title: 'Premium Content Creators',
    desc: 'Monetize your videos, courses, tutorials, and exclusive content with pay-per-view or subscription models.',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--color-brand)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" />
      </svg>
    ),
    title: 'Membership Communities',
    desc: 'Build thriving paid communities with exclusive access, private channels, and member-only events.',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--color-brand)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
        <line x1="8" y1="21" x2="16" y2="21" />
        <line x1="12" y1="17" x2="12" y2="21" />
      </svg>
    ),
    title: 'Team Management',
    desc: 'Manage multiple communities with your team. Assign roles, set permissions, and collaborate efficiently.',
  },
]

export default function UseCases() {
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
    <section ref={ref} id="usecases" className="py-20 md:py-24 bg-bg-alt">
      <div className="max-w-(--size-container) mx-auto px-7">
        <div className="text-center mb-14">
          <h2 className="reveal text-(length:--font-size-h2-mobile) md:text-(length:--font-size-h2) font-extrabold text-primary tracking-tight mb-4">
            Built for every creator
          </h2>
          <p className="reveal text-(length:--font-size-body) text-secondary max-w-lg mx-auto" style={{ animationDelay: '0.1s' }}>
            Whether you're a solo creator or managing a team, Startline adapts to your needs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cases.map((c, i) => (
            <div
              key={c.title}
              className="reveal bg-(--color-bg) rounded-(--radius-card-lg) border border-border p-7 transition-all duration-(--duration-moderate) hover:shadow-(--shadow-lg) hover:-translate-y-1"
              style={{ animationDelay: `${(i + 1) * 0.1}s` }}
            >
              <div className="w-(--size-icon-lg) h-(--size-icon-lg) rounded-(--radius-inner) bg-brand-soft flex items-center justify-center mb-5">
                {c.icon}
              </div>
              <h3 className="text-(length:--font-size-card-title) font-bold text-primary mb-2">{c.title}</h3>
              <p className="text-(length:--font-size-small) text-secondary leading-relaxed mb-4">{c.desc}</p>
              <a href="#" className="inline-flex items-center gap-1.5 text-(length:--font-size-small) font-semibold text-brand hover:text-brand-hover transition-colors">
                Learn more
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
