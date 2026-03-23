import {
  Container, Button, Badge, Grid, SectionHeader,
  TestimonialCard, PricingCard, Toggle, SocialProof,
  FeatureCard, AnimatedCounter, Banner,
} from '@/components/ui'
import { useState } from 'react'

const UsersIcon = () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--color-brand)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" /></svg>
const ChartIcon = () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--color-brand)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 20V10M12 20V4M6 20v-6" /></svg>
const ShieldIcon = () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--color-brand)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>
const ZapIcon = () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--color-brand)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" /></svg>

export default function LandingSaas() {
  const [annual, setAnnual] = useState(false)

  return (
    <div className="min-h-screen bg-(--color-bg)">
      <Banner variant="brand" dismissible icon={<span>🎉</span>}>
        New: AI-powered analytics now available — <a href="#" className="underline font-semibold">upgrade today</a>
      </Banner>

      {/* Nav */}
      <nav className="sticky top-0 z-(--z-sticky) bg-(--color-bg)/95 backdrop-blur-md border-b border-border">
        <Container className="h-(--size-navbar-scrolled) flex items-center justify-between">
          <span className="text-(length:--font-size-logo) font-extrabold text-primary tracking-tight">ProjectFlow</span>
          <div className="hidden md:flex items-center gap-6">
            <a href="#features" className="text-sm font-medium text-secondary hover:text-primary transition-colors">Features</a>
            <a href="#pricing" className="text-sm font-medium text-secondary hover:text-primary transition-colors">Pricing</a>
            <a href="#testimonials" className="text-sm font-medium text-secondary hover:text-primary transition-colors">Testimonials</a>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm">Log in</Button>
            <Button size="sm">Start free trial</Button>
          </div>
        </Container>
      </nav>

      {/* Hero */}
      <section className="py-20 md:py-28">
        <Container className="text-center">
          <Badge color="brand" size="lg" className="mb-6" icon={<span>⚡</span>}>Ship 10x faster</Badge>
          <h1 className="text-(length:--font-size-hero-mobile) md:text-(length:--font-size-hero) font-extrabold text-primary leading-none tracking-tighter mb-6 max-w-4xl mx-auto">
            The project management tool your team actually enjoys
          </h1>
          <p className="text-(length:--font-size-body-lg) text-secondary leading-relaxed max-w-2xl mx-auto mb-10">
            Stop fighting your tools. ProjectFlow brings tasks, docs, and team chat into one beautiful workspace. No more context switching.
          </p>
          <div className="flex flex-wrap justify-center gap-4 mb-10">
            <Button size="lg">Start free trial</Button>
            <Button variant="secondary" size="lg">Watch demo</Button>
          </div>
          <SocialProof avatars={[{ name: 'A' }, { name: 'B' }, { name: 'C' }, { name: 'D' }, { name: 'E' }, { name: 'F' }]} text="Join 2,000+ teams already shipping faster" />
        </Container>
      </section>

      {/* Stats */}
      <section className="py-16 bg-(--color-bg-alt)">
        <Container>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div><div className="text-(length:--font-size-h2-mobile) font-extrabold text-primary"><AnimatedCounter value={2000} suffix="+" /></div><div className="text-(length:--font-size-small) text-secondary mt-1">Teams</div></div>
            <div><div className="text-(length:--font-size-h2-mobile) font-extrabold text-primary"><AnimatedCounter value={50} suffix="M+" /></div><div className="text-(length:--font-size-small) text-secondary mt-1">Tasks completed</div></div>
            <div><div className="text-(length:--font-size-h2-mobile) font-extrabold text-primary"><AnimatedCounter value={99.9} suffix="%" decimals={1} /></div><div className="text-(length:--font-size-small) text-secondary mt-1">Uptime</div></div>
            <div><div className="text-(length:--font-size-h2-mobile) font-extrabold text-primary"><AnimatedCounter value={4.9} suffix="/5" decimals={1} /></div><div className="text-(length:--font-size-small) text-secondary mt-1">User rating</div></div>
          </div>
        </Container>
      </section>

      {/* Features */}
      <section id="features" className="py-20">
        <Container>
          <SectionHeader title="Everything your team needs" subtitle="Powerful features that work together seamlessly." />
          <Grid cols={4} gap="md">
            <FeatureCard icon={<ZapIcon />} title="Lightning Fast" description="Real-time collaboration with instant sync. No loading screens, no delays." />
            <FeatureCard icon={<UsersIcon />} title="Team First" description="Built for teams of all sizes. Roles, permissions, and shared workspaces." iconColor="purple" />
            <FeatureCard icon={<ChartIcon />} title="Smart Analytics" description="AI-powered insights into team productivity, bottlenecks, and trends." iconColor="success" />
            <FeatureCard icon={<ShieldIcon />} title="Enterprise Security" description="SOC 2 compliant, SSO, audit logs, and end-to-end encryption." iconColor="warning" />
          </Grid>
        </Container>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 bg-(--color-bg-alt)">
        <Container>
          <SectionHeader title="Simple pricing" subtitle="Start free, scale when you're ready." />
          <div className="flex justify-center gap-3 mb-10">
            <span className={`text-sm font-medium ${!annual ? 'text-primary' : 'text-muted'}`}>Monthly</span>
            <Toggle checked={annual} onChange={setAnnual} />
            <span className={`text-sm font-medium ${annual ? 'text-primary' : 'text-muted'}`}>Annual <Badge color="success" size="sm">-20%</Badge></span>
          </div>
          <Grid cols={3} gap="lg">
            <PricingCard name="Starter" price={`$${annual ? 0 : 0}`} period="/free" description="For individuals" features={['5 projects', '1 GB storage', 'Basic analytics']} cta="Get started free" />
            <PricingCard name="Team" price={`$${annual ? 12 : 15}`} description="For growing teams" features={['Unlimited projects', '100 GB storage', 'Advanced analytics', 'Team features', 'Priority support']} highlighted badge="⭐ Popular" />
            <PricingCard name="Enterprise" price="Custom" period="" description="For large organizations" features={['Everything in Team', 'SSO & SAML', 'Audit logs', 'Custom integrations', 'SLA guarantee', 'Dedicated CSM']} />
          </Grid>
        </Container>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-20">
        <Container>
          <SectionHeader title="Loved by teams everywhere" />
          <Grid cols={3} gap="lg">
            <TestimonialCard quote="ProjectFlow replaced 4 different tools for us. Our team velocity increased by 40% in the first month." name="Rachel Kim" role="VP Engineering" company="Vercel" rating={5} avatarColor="purple" />
            <TestimonialCard quote="The best project management tool I've ever used. It just gets out of the way and lets us work." name="David Park" role="Tech Lead" company="Stripe" rating={5} avatarColor="brand" />
            <TestimonialCard quote="We evaluated 12 tools. ProjectFlow won because it's the only one our entire team actually enjoys using." name="Maria Santos" role="Product Manager" company="Figma" rating={5} avatarColor="success" />
          </Grid>
        </Container>
      </section>

      {/* CTA */}
      <section className="py-20 bg-(--color-bg-alt)">
        <Container size="sm" className="text-center">
          <h2 className="text-(length:--font-size-h3) font-extrabold text-primary tracking-tight mb-4">Ready to ship faster?</h2>
          <p className="text-(length:--font-size-body) text-secondary mb-8">Start your free trial today. No credit card required.</p>
          <Button size="lg">Start free trial</Button>
        </Container>
      </section>
    </div>
  )
}
