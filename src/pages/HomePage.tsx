import { Link } from 'react-router-dom'
import { Container, Badge, Card, Grid, Button, Kbd, StatsRow } from '@/components/ui'

const highlights = [
  { icon: '🧩', title: '100+ UI Components', desc: 'Buttons, forms, tables, modals, charts, skeletons — every component typed, tested, and tokenized.' },
  { icon: '🎨', title: '10 Themes', desc: 'Light and dark themes with live switching. Or build your own with the Design Token Customizer.' },
  { icon: '📐', title: 'Design Token System', desc: 'Colors, typography, spacing, radius, shadows — all controlled from one CSS file. Change once, updates everywhere.' },
  { icon: '🏗️', title: 'Feature Architecture', desc: 'Jotai + jotai-tanstack-query + Axios. Each feature self-contained with its own store, API, hooks, and types.' },
  { icon: '🧪', title: '203 Tests', desc: 'Vitest + Testing Library. Component tests, hook tests, utility tests, and feature integration tests.' },
  { icon: '📱', title: 'Fully Responsive', desc: 'Mobile hamburger menus, responsive grids, bottom tab bars. Every page works from 320px to 4K.' },
]

const projects = [
  {
    title: 'Admin Dashboard',
    desc: 'Complete admin panel with users, content, kanban board, calendar, billing, and more.',
    href: '/admin',
    badge: 'Admin',
    color: 'warning' as const,
    pages: ['Dashboard', 'Users', 'Analytics', 'Content', 'Board', 'Calendar', 'Billing', 'Team', 'Settings', 'Audit Log'],
  },
  {
    title: 'Social Platform',
    desc: 'Instagram-like social app with feed, explore, reels, DMs, and profiles.',
    href: '/social',
    badge: 'Social',
    color: 'purple' as const,
    pages: ['Feed', 'Explore', 'Reels', 'Messages', 'Notifications', 'Profile', 'Create', 'Settings'],
  },
]

const landings = [
  { name: 'Community', href: '/landing', desc: 'Creator platform with hero, features, FAQ' },
  { name: 'SaaS', href: '/landing-saas', desc: 'Project management tool with pricing' },
  { name: 'Agency', href: '/landing-agency', desc: 'Digital agency with case studies' },
  { name: 'AI Platform', href: '/landing-ai', desc: 'Developer API with code examples' },
]

const tools = [
  { name: 'Playground', href: '/playground', desc: 'Interactive component explorer with prop controls and code output', badge: 'Interactive' },
  { name: 'Design Tokens', href: '/showcase', desc: 'Visual customizer — generate complete CSS for your brand', badge: 'Customizer' },
  { name: 'Architecture', href: '/architecture', desc: 'Folder structure, state patterns, and how to add features', badge: 'Docs' },
  { name: 'Getting Started', href: '/getting-started', desc: 'How to set up a new project from this template', badge: 'Guide' },
]

const techStack = [
  'React 19', 'TypeScript', 'Tailwind CSS v4', 'Vite', 'Jotai', 'jotai-tanstack-query', 'Axios', 'React Router', 'Vitest',
]

export default function HomePage() {
  return (
    <div className="min-h-screen bg-(--color-bg)">
      {/* Hero */}
      <section className="py-20 md:py-28">
        <Container>
          <div className="max-w-3xl mx-auto text-center">
            <Badge color="brand" size="lg" className="mb-6" icon={<span>🚀</span>}>Startline</Badge>
            <h1 className="text-(length:--font-size-hero-mobile) md:text-(length:--font-size-hero) font-extrabold text-primary tracking-tighter mb-6">
              Ship your next React project in days, not months
            </h1>
            <p className="text-(length:--font-size-body-lg) text-secondary leading-relaxed max-w-2xl mx-auto mb-10">
              100+ components, 46 pages, 2 full app templates, design token system, and production-ready architecture. Everything you need — nothing you don't.
            </p>
            <div className="flex flex-wrap justify-center gap-3 mb-12">
              <Button as="a" href="/playground" size="lg">Explore Components</Button>
              <Button as="a" href="/admin" variant="secondary" size="lg">Admin Demo</Button>
              <Button as="a" href="/social" variant="ghost" size="lg">Social Demo</Button>
            </div>

            {/* Tech stack */}
            <div className="flex flex-wrap justify-center gap-2">
              {techStack.map((t) => (
                <span key={t} className="text-(length:--font-size-tag) font-medium text-muted bg-(--color-bg-alt) border border-border rounded-(--radius-pill) px-3 py-1">{t}</span>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Stats */}
      <section className="py-12 bg-(--color-bg-alt) border-y border-border">
        <Container>
          <StatsRow items={[
            { value: '100+', label: 'Components' },
            { value: '46', label: 'Pages' },
            { value: '10', label: 'Themes' },
            { value: '203', label: 'Tests' },
          ]} />
        </Container>
      </section>

      {/* Why Startline */}
      <section className="py-16">
        <Container>
          <h2 className="text-(length:--font-size-h2-mobile) md:text-(length:--font-size-h2) font-extrabold text-primary tracking-tight text-center mb-4">What's included</h2>
          <p className="text-(length:--font-size-body) text-secondary text-center max-w-xl mx-auto mb-12">Not just components — a complete foundation for building production apps.</p>
          <Grid cols={3} gap="md">
            {highlights.map((h) => (
              <Card key={h.title} padding="lg" hover="lift">
                <span className="text-3xl mb-3 block">{h.icon}</span>
                <h3 className="text-(length:--font-size-card-title-sm) font-bold text-primary mb-2">{h.title}</h3>
                <p className="text-(length:--font-size-small) text-secondary leading-relaxed">{h.desc}</p>
              </Card>
            ))}
          </Grid>
        </Container>
      </section>

      {/* App Templates */}
      <section className="py-16 bg-(--color-bg-alt)">
        <Container>
          <h2 className="text-(length:--font-size-h2-mobile) md:text-(length:--font-size-h2) font-extrabold text-primary tracking-tight text-center mb-4">Full App Templates</h2>
          <p className="text-(length:--font-size-body) text-secondary text-center max-w-xl mx-auto mb-12">Two complete applications — not just demos, real production-ready code with routing, state management, and API integration.</p>
          <Grid cols={2} gap="lg">
            {projects.map((p) => (
              <Link key={p.title} to={p.href} className="block group">
                <Card padding="lg" hover="both" className="h-full">
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="text-(length:--font-size-card-title-lg) font-bold text-primary group-hover:text-brand transition-colors">{p.title}</h3>
                    <Badge color={p.color} size="sm">{p.badge}</Badge>
                  </div>
                  <p className="text-(length:--font-size-small) text-secondary leading-relaxed mb-4">{p.desc}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {p.pages.map((page) => (
                      <span key={page} className="text-(length:--font-size-micro) text-muted bg-(--color-bg-subtle) rounded px-2 py-0.5">{page}</span>
                    ))}
                  </div>
                </Card>
              </Link>
            ))}
          </Grid>
        </Container>
      </section>

      {/* Landing Pages */}
      <section className="py-16">
        <Container>
          <h2 className="text-(length:--font-size-h2-mobile) md:text-(length:--font-size-h2) font-extrabold text-primary tracking-tight text-center mb-4">Landing Pages</h2>
          <p className="text-(length:--font-size-body) text-secondary text-center max-w-xl mx-auto mb-12">4 landing page variants for different use cases — ready to customize for any product.</p>
          <Grid cols={4} gap="md">
            {landings.map((l) => (
              <Link key={l.name} to={l.href} className="block group">
                <Card padding="md" hover="glow" className="h-full">
                  <h3 className="text-(length:--font-size-body-xs) font-bold text-primary group-hover:text-brand transition-colors mb-1">{l.name}</h3>
                  <p className="text-(length:--font-size-small) text-secondary">{l.desc}</p>
                </Card>
              </Link>
            ))}
          </Grid>
        </Container>
      </section>

      {/* Page Examples */}
      <section className="py-16 bg-(--color-bg-alt)">
        <Container>
          <h2 className="text-(length:--font-size-h2-mobile) md:text-(length:--font-size-h2) font-extrabold text-primary tracking-tight text-center mb-4">Standalone Pages</h2>
          <p className="text-(length:--font-size-body) text-secondary text-center max-w-xl mx-auto mb-12">Common pages every app needs — ready to drop in and customize.</p>
          <Grid cols={3} gap="md">
            {[
              { name: 'Login', href: '/login', icon: '🔐', desc: 'Email + social login with remember me' },
              { name: 'Sign Up', href: '/signup', icon: '📝', desc: 'Registration with terms and social auth' },
              { name: 'Forgot Password', href: '/forgot-password', icon: '🔑', desc: 'Reset flow with email confirmation' },
              { name: 'Onboarding', href: '/onboarding', icon: '🎯', desc: '4-step wizard with profile and preferences' },
              { name: 'Account Settings', href: '/account', icon: '⚙️', desc: 'Profile, security, notifications, appearance' },
              { name: '404 Page', href: '/this-page-does-not-exist', icon: '🚫', desc: 'Not found page with navigation links' },
            ].map((page) => (
              <Link key={page.name} to={page.href} className="block group">
                <Card padding="md" hover="glow" className="h-full">
                  <span className="text-2xl mb-2 block">{page.icon}</span>
                  <h3 className="text-(length:--font-size-body-xs) font-bold text-primary group-hover:text-brand transition-colors mb-1">{page.name}</h3>
                  <p className="text-(length:--font-size-small) text-secondary">{page.desc}</p>
                </Card>
              </Link>
            ))}
          </Grid>
        </Container>
      </section>

      {/* Tools & Docs */}
      <section className="py-16 bg-(--color-bg-alt)">
        <Container>
          <h2 className="text-(length:--font-size-h2-mobile) md:text-(length:--font-size-h2) font-extrabold text-primary tracking-tight text-center mb-4">Tools & Documentation</h2>
          <p className="text-(length:--font-size-body) text-secondary text-center max-w-xl mx-auto mb-12">Everything you need to understand, customize, and extend the template.</p>
          <Grid cols={2} gap="lg">
            {tools.map((t) => (
              <Link key={t.name} to={t.href} className="block group">
                <Card padding="lg" hover="both" className="h-full">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="text-(length:--font-size-card-title-sm) font-bold text-primary group-hover:text-brand transition-colors">{t.name}</h3>
                    <Badge color="brand" size="sm">{t.badge}</Badge>
                  </div>
                  <p className="text-(length:--font-size-small) text-secondary leading-relaxed">{t.desc}</p>
                </Card>
              </Link>
            ))}
          </Grid>
        </Container>
      </section>

      {/* Quick start */}
      <section className="py-16">
        <Container size="sm" className="text-center">
          <h2 className="text-(length:--font-size-h3) font-extrabold text-primary tracking-tight mb-4">Get started in 30 seconds</h2>
          <div className="bg-(--color-bg-alt) border border-border rounded-(--radius-card) p-(--space-card-padding) text-left mb-6">
            <pre className="text-[13px] font-mono text-primary leading-[2]">
              <code>
                <span className="text-muted">$</span> git clone https://github.com/Relja92/React-Startline-Template.git startline{'\n'}
                <span className="text-muted">$</span> cd startline{'\n'}
                <span className="text-muted">$</span> npm install{'\n'}
                <span className="text-muted">$</span> npm run dev
              </code>
            </pre>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            <Button as="a" href="/getting-started" size="md">Setup Guide</Button>
            <Button as="a" href="/architecture" variant="secondary" size="md">Architecture Docs</Button>
          </div>
          <p className="text-(length:--font-size-small) text-muted mt-6">
            Press <Kbd>⌘</Kbd> + <Kbd>K</Kbd> to navigate anywhere
          </p>
        </Container>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-border">
        <Container className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="text-(length:--font-size-logo) font-extrabold text-primary tracking-tight">Startline</span>
            <Badge color="neutral" size="sm">v1.0.0</Badge>
          </div>
          <p className="text-(length:--font-size-small) text-muted">
            Built with React 19, TypeScript, and Tailwind CSS v4
          </p>
        </Container>
      </footer>
    </div>
  )
}
