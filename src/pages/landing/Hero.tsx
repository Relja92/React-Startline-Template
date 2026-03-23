import { useEffect, useRef } from 'react'

const notifications = [
  { amount: '+$49.99', pos: 'top-16 left-8', delay: '0s' },
  { amount: '+$19.99', pos: 'top-32 right-12', delay: '1.5s' },
  { amount: '+$99.00', pos: 'bottom-24 left-16', delay: '3s' },
  { amount: '+$29.99', pos: 'top-48 right-4', delay: '4.5s' },
]

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null)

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
    const els = sectionRef.current?.querySelectorAll('.reveal')
    els?.forEach((el) => observer.observe(el))
    return () => els?.forEach((el) => observer.unobserve(el))
  }, [])

  return (
    <section ref={sectionRef} className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
      {/* Dot patterns */}
      <div className="absolute top-10 left-0 w-[220px] h-[220px] rounded-full opacity-[0.08] dot-pattern" />
      <div className="absolute bottom-20 right-0 w-[220px] h-[220px] rounded-full opacity-[0.08] dot-pattern" />

      <div className="max-w-(--size-container) mx-auto px-7">
        <div className="max-w-3xl mx-auto text-center">
          {/* Badge */}
          <div className="reveal inline-flex items-center gap-2 bg-brand-soft text-brand text-(length:--font-size-caption) font-semibold py-1.5 px-4 rounded-(--radius-pill) mb-6">
            <span>✨</span> 500+ Creators
          </div>

          {/* Heading */}
          <h1 className="reveal text-(length:--font-size-hero-mobile) md:text-(length:--font-size-hero) font-extrabold text-primary leading-none tracking-tighter mb-6" style={{ animationDelay: '0.1s' }}>
            Build and Monetize Your Community
          </h1>

          {/* Subheading */}
          <p className="reveal text-(length:--font-size-card-title-sm) md:text-(length:--font-size-body-lg) text-secondary leading-relaxed max-w-xl mx-auto mb-10" style={{ animationDelay: '0.2s' }}>
            Launch paid communities, offer premium content, and grow your creator business with powerful tools designed for modern creators.
          </p>

          {/* CTA Buttons */}
          <div className="reveal flex flex-wrap items-center justify-center gap-4 mb-16" style={{ animationDelay: '0.3s' }}>
            <a href="#" className="bg-brand hover:bg-brand-hover text-white text-(length:--font-size-body) font-semibold py-4 px-8 rounded-(--radius-pill) transition-all duration-(--duration-moderate) hover:-translate-y-0.5 shadow-(--shadow-btn)">
              Get started
            </a>
            <a href="#product" className="bg-(--color-bg) text-primary text-(length:--font-size-body) font-semibold py-4 px-8 rounded-(--radius-pill) border-[1.5px] border-border-strong transition-all duration-(--duration-moderate) hover:border-brand hover:text-brand hover:-translate-y-0.5 hover:shadow-(--shadow-btn-hover)">
              Learn more
            </a>
          </div>
        </div>

        {/* Dashboard Mockup */}
        <div className="reveal perspective-mock max-w-4xl mx-auto" style={{ animationDelay: '0.4s' }}>
          <div className="bg-(--color-bg) rounded-(--radius-card-lg) border border-border shadow-(--shadow-2xl) overflow-hidden">
            {/* Mock Browser Bar */}
            <div className="flex items-center gap-3 px-5 py-3 border-b border-border bg-bg-alt">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-dot-red" />
                <div className="w-3 h-3 rounded-full bg-dot-yellow" />
                <div className="w-3 h-3 rounded-full bg-dot-green" />
              </div>
              <div className="flex-1 flex justify-center">
                <div className="bg-bg-subtle rounded-md px-4 py-1 text-(length:--font-size-tag) text-muted">app.startline.dev/dashboard</div>
              </div>
            </div>

            {/* Mock Dashboard Content */}
            <div className="flex min-h-[360px]">
              {/* Sidebar */}
              <div className="hidden md:flex flex-col w-(--size-sidebar) border-r border-border p-4 gap-1 bg-bg-alt">
                {['Home', 'Overview', 'Marketplace', 'Channel', 'Members', 'Analytics', 'Settings'].map((item, i) => (
                  <div key={item} className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-(length:--font-size-caption) font-medium ${i === 1 ? 'bg-brand-soft text-brand' : 'text-secondary hover:bg-bg-subtle'}`}>
                    <div className={`w-4 h-4 rounded ${i === 1 ? 'bg-brand/20' : 'bg-border'}`} />
                    {item}
                  </div>
                ))}
              </div>

              {/* Main Content */}
              <div className="flex-1 p-5">
                <div className="flex items-center justify-between mb-5">
                  <h3 className="text-(length:--font-size-card-title-sm) font-bold">Overview</h3>
                  <div className="text-(length:--font-size-tag) text-muted bg-bg-subtle px-3 py-1 rounded-md">Last 30 days</div>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-5">
                  {[
                    { label: 'Revenue', value: '$12,458', change: '+23%', up: true },
                    { label: 'Members', value: '1,247', change: '+12%', up: true },
                    { label: 'Content', value: '89', change: '+8%', up: true },
                    { label: 'Engagement', value: '94%', change: '+5%', up: true },
                  ].map((stat) => (
                    <div key={stat.label} className="bg-bg-alt rounded-(--radius-inner) p-3 border border-border">
                      <div className="text-(length:--font-size-micro) text-muted mb-1">{stat.label}</div>
                      <div className="text-(length:--font-size-card-title-lg) font-bold text-primary">{stat.value}</div>
                      <div className={`text-(length:--font-size-micro) font-medium ${stat.up ? 'text-success' : 'text-red-500'}`}>{stat.change}</div>
                    </div>
                  ))}
                </div>

                {/* Chart Area */}
                <div className="bg-bg-alt rounded-(--radius-inner) border border-border p-4 mb-5">
                  <div className="text-(length:--font-size-caption) font-semibold mb-3">Revenue Trend</div>
                  <svg viewBox="0 0 600 120" className="w-full h-auto">
                    <defs>
                      <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="var(--color-brand)" stopOpacity="0.3" />
                        <stop offset="100%" stopColor="var(--color-brand)" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    <path className="chart-fill" d="M0,100 L50,85 L100,90 L150,60 L200,70 L250,45 L300,50 L350,30 L400,35 L450,20 L500,25 L550,10 L600,15 L600,120 L0,120 Z" fill="url(#chartGrad)" />
                    <path className="chart-line" d="M0,100 L50,85 L100,90 L150,60 L200,70 L250,45 L300,50 L350,30 L400,35 L450,20 L500,25 L550,10 L600,15" fill="none" stroke="var(--color-brand)" strokeWidth="2.5" strokeLinecap="round" />
                  </svg>
                </div>

                {/* Recent Payments Table */}
                <div className="bg-bg-alt rounded-(--radius-inner) border border-border overflow-hidden">
                  <div className="px-4 py-2.5 border-b border-border text-(length:--font-size-caption) font-semibold">Recent Payments</div>
                  {[
                    { name: 'Alex Johnson', amount: '$49.99', type: 'Subscription', time: '2m ago' },
                    { name: 'Sarah Chen', amount: '$19.99', type: 'Content', time: '5m ago' },
                    { name: 'Mike Ross', amount: '$9.99', type: 'Tip', time: '12m ago' },
                  ].map((payment, i) => (
                    <div key={i} className={`flex items-center justify-between px-4 py-2.5 text-(length:--font-size-tag) ${i < 2 ? 'border-b border-border' : ''}`}>
                      <div className="flex items-center gap-2.5">
                        <div className="w-(--size-avatar) h-(--size-avatar) rounded-full bg-brand-soft flex items-center justify-center text-(length:--font-size-micro) font-bold text-brand">
                          {payment.name[0]}
                        </div>
                        <span className="font-medium text-primary">{payment.name}</span>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="text-muted hidden sm:block">{payment.time}</span>
                        <span className="bg-brand-soft text-brand px-2 py-0.5 rounded text-(length:--font-size-micro) font-medium">{payment.type}</span>
                        <span className="font-semibold text-primary">{payment.amount}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Notifications */}
      {notifications.map((n, i) => (
        <div
          key={i}
          className={`absolute ${n.pos} hidden lg:flex items-center gap-2 bg-(--color-bg) rounded-(--radius-pill) shadow-(--shadow-lg) border border-border px-3 py-1.5 text-(length:--font-size-tag) font-semibold text-success ${i % 2 === 0 ? 'animate-float-1' : 'animate-float-2'}`}
          style={{ animationDelay: n.delay }}
        >
          <div className="w-5 h-5 rounded-full bg-success/10 flex items-center justify-center">
            <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
              <path d="M5 2v6M2 5h6" stroke="var(--color-success)" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </div>
          {n.amount}
        </div>
      ))}
    </section>
  )
}
