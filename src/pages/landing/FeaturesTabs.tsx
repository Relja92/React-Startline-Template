import { useState, useEffect, useRef } from 'react'

const tabs = [
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" />
      </svg>
    ),
    label: 'Memberships',
    title: 'Manage your members effortlessly',
    desc: 'Track subscriptions, manage access levels, and keep your community organized with powerful membership tools.',
    bullets: ['Member directory & profiles', 'Custom access levels', 'Automated onboarding', 'Bulk member management'],
    mockData: [
      { name: 'Premium', members: '847', status: 'Active', revenue: '$16,893' },
      { name: 'Basic', members: '1,234', status: 'Active', revenue: '$6,170' },
      { name: 'VIP', members: '156', status: 'Active', revenue: '$7,644' },
    ]
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
        <polyline points="14 2 14 8 20 8" />
      </svg>
    ),
    label: 'Content Library',
    title: 'Organize and deliver your content',
    desc: 'Upload, organize, and distribute premium content to your paying members with advanced content management tools.',
    bullets: ['File uploads & hosting', 'Content scheduling', 'Drip content delivery', 'Analytics & insights'],
    mockData: [
      { name: 'Course: Advanced Tips', members: '342 views', status: 'Published', revenue: '$3,420' },
      { name: 'Video: Behind Scenes', members: '891 views', status: 'Published', revenue: '$1,782' },
      { name: 'Guide: Getting Started', members: '1.2k views', status: 'Draft', revenue: '$0' },
    ]
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
      </svg>
    ),
    label: 'Direct Messages',
    title: 'Connect directly with your audience',
    desc: 'Engage with your community through private messaging, group chats, and broadcast announcements.',
    bullets: ['Private 1-on-1 messaging', 'Group chat channels', 'Broadcast announcements', 'Message scheduling'],
    mockData: [
      { name: 'General Chat', members: '1,247 members', status: 'Active', revenue: '24 online' },
      { name: 'VIP Lounge', members: '156 members', status: 'Active', revenue: '12 online' },
      { name: 'Announcements', members: '2,089 followers', status: 'Active', revenue: '—' },
    ]
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 1v22M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6" />
      </svg>
    ),
    label: 'Payments',
    title: 'Flexible payment solutions',
    desc: 'Accept payments globally with support for multiple currencies, payment methods, and automated invoicing.',
    bullets: ['Multi-currency support', 'Instant payouts', 'Invoice generation', 'Tax handling'],
    mockData: [
      { name: 'Mar 2026', members: '$12,458', status: 'Completed', revenue: '+23%' },
      { name: 'Feb 2026', members: '$10,134', status: 'Completed', revenue: '+18%' },
      { name: 'Jan 2026', members: '$8,590', status: 'Completed', revenue: '+15%' },
    ]
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
        <line x1="8" y1="21" x2="16" y2="21" />
        <line x1="12" y1="17" x2="12" y2="21" />
      </svg>
    ),
    label: 'Team Management',
    title: 'Collaborate with your team',
    desc: 'Invite team members, set permissions, and work together to manage your community at scale.',
    bullets: ['Role-based permissions', 'Activity logs', 'Team analytics', 'Shared inbox'],
    mockData: [
      { name: 'Sarah (Admin)', members: 'Full Access', status: 'Active', revenue: 'Owner' },
      { name: 'Mike (Moderator)', members: 'Content + Chat', status: 'Active', revenue: 'Moderator' },
      { name: 'Alex (Support)', members: 'Chat Only', status: 'Active', revenue: 'Support' },
    ]
  },
]

export default function FeaturesTabs() {
  const [active, setActive] = useState(0)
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

  const tab = tabs[active]

  return (
    <section ref={ref} id="features" className="py-20 md:py-24">
      <div className="max-w-(--size-container) mx-auto px-7">
        <div className="text-center mb-14">
          <h2 className="reveal text-(length:--font-size-h2-mobile) md:text-(length:--font-size-h2) font-extrabold text-primary tracking-tight mb-4">
            Powerful features, simple interface
          </h2>
          <p className="reveal text-(length:--font-size-body) text-secondary max-w-lg mx-auto" style={{ animationDelay: '0.1s' }}>
            Explore the tools that make Startline the go-to template for builders.
          </p>
        </div>

        <div className="reveal flex flex-col lg:flex-row gap-8" style={{ animationDelay: '0.2s' }}>
          {/* Sidebar Tabs */}
          <div className="lg:w-(--size-sidebar-tabs) flex-shrink-0">
            <div className="lg:sticky lg:top-24 flex lg:flex-col gap-1 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0">
              {tabs.map((t, i) => (
                <button
                  key={t.label}
                  onMouseEnter={() => setActive(i)}
                  onClick={() => setActive(i)}
                  className={`flex items-center gap-2.5 px-4 py-2.5 rounded-lg text-(length:--font-size-body-xs) font-medium whitespace-nowrap transition-all duration-(--duration-default) ${
                    active === i
                      ? 'bg-brand-soft text-brand'
                      : 'text-secondary hover:bg-bg-subtle'
                  }`}
                >
                  {t.icon}
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          {/* Content Panel */}
          <div className="flex-1 bg-(--color-bg) rounded-(--radius-card-lg) border border-border p-6 md:p-8 min-h-[420px]">
            <h3 className="text-(length:--font-size-feature-title) font-bold text-primary mb-3">{tab.title}</h3>
            <p className="text-(length:--font-size-body-sm) text-secondary leading-relaxed mb-6">{tab.desc}</p>

            {/* Bullet points */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-8">
              {tab.bullets.map((bullet) => (
                <div key={bullet} className="flex items-center gap-2.5 text-(length:--font-size-small) text-secondary">
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="flex-shrink-0">
                    <path d="M3 7l3 3L11 4" stroke="var(--color-brand)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  {bullet}
                </div>
              ))}
            </div>

            {/* Mock Table */}
            <div className="bg-bg-alt rounded-(--radius-inner) border border-border overflow-hidden">
              <div className="grid grid-cols-4 gap-4 px-4 py-2.5 border-b border-border text-(length:--font-size-micro) font-semibold text-muted uppercase tracking-(--tracking-label)">
                <span>Name</span>
                <span>Details</span>
                <span>Status</span>
                <span className="text-right">Value</span>
              </div>
              {tab.mockData.map((row, i) => (
                <div key={i} className={`grid grid-cols-4 gap-4 px-4 py-3 text-(length:--font-size-caption) ${i < tab.mockData.length - 1 ? 'border-b border-border' : ''}`}>
                  <span className="font-medium text-primary truncate">{row.name}</span>
                  <span className="text-secondary truncate">{row.members}</span>
                  <span>
                    <span className={`inline-flex px-2 py-0.5 rounded text-(length:--font-size-micro) font-medium ${
                      row.status === 'Active' || row.status === 'Published' || row.status === 'Completed'
                        ? 'bg-success/10 text-success'
                        : 'bg-warning/10 text-warning'
                    }`}>
                      {row.status}
                    </span>
                  </span>
                  <span className="text-right font-medium text-primary">{row.revenue}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
