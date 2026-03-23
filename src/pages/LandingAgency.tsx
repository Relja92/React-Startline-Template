import {
  Container, Button, Badge, Grid, Card, SectionHeader,
  TestimonialCard, AnimatedCounter, SocialProof, ComparisonTable,
} from '@/components/ui'

const caseStudies = [
  { client: 'TechStart', result: '+340% conversion rate', desc: 'Complete brand redesign and website rebuild for Series A fintech startup.', color: "brand" as const },
  { client: 'GreenLeaf', result: '$2.4M in first year', desc: 'E-commerce platform and marketing strategy for sustainable fashion brand.', color: 'success' as const },
  { client: 'MedFlow', result: '50K monthly users', desc: 'Patient portal and telemedicine platform for healthcare provider network.', color: 'purple' as const },
]

export default function LandingAgency() {
  return (
    <div className="min-h-screen bg-(--color-bg)">
      {/* Nav */}
      <nav className="sticky top-0 z-(--z-sticky) bg-(--color-bg)/95 backdrop-blur-md border-b border-border">
        <Container className="h-(--size-navbar-scrolled) flex items-center justify-between">
          <span className="text-(length:--font-size-logo) font-extrabold text-primary tracking-tight">Nexus<span className="text-brand">Studio</span></span>
          <div className="hidden md:flex items-center gap-6">
            <a href="#work" className="text-sm font-medium text-secondary hover:text-primary transition-colors">Work</a>
            <a href="#services" className="text-sm font-medium text-secondary hover:text-primary transition-colors">Services</a>
            <a href="#about" className="text-sm font-medium text-secondary hover:text-primary transition-colors">About</a>
          </div>
          <Button size="sm">Book a call</Button>
        </Container>
      </nav>

      {/* Hero */}
      <section className="py-24 md:py-32">
        <Container>
          <div className="max-w-3xl">
            <Badge color="neutral" size="md" className="mb-6">Digital Agency</Badge>
            <h1 className="text-(length:--font-size-hero-mobile) md:text-(length:--font-size-hero) font-extrabold text-primary leading-none tracking-tighter mb-6">
              We build digital products that <span className="text-brand">drive growth</span>
            </h1>
            <p className="text-(length:--font-size-body-lg) text-secondary leading-relaxed mb-10 max-w-xl">
              From strategy to launch — we partner with ambitious startups and established brands to create products people love.
            </p>
            <div className="flex flex-wrap gap-4 mb-10">
              <Button size="lg">Start a project</Button>
              <Button variant="secondary" size="lg">View our work</Button>
            </div>
            <SocialProof avatars={[{ name: 'A' }, { name: 'B' }, { name: 'C' }]} text="Trusted by 100+ companies worldwide" />
          </div>
        </Container>
      </section>

      {/* Stats */}
      <section className="py-16 border-y border-border">
        <Container>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div><div className="text-(length:--font-size-h2-mobile) font-extrabold text-primary"><AnimatedCounter value={150} suffix="+" /></div><div className="text-(length:--font-size-small) text-secondary mt-1">Projects delivered</div></div>
            <div><div className="text-(length:--font-size-h2-mobile) font-extrabold text-primary"><AnimatedCounter value={98} suffix="%" /></div><div className="text-(length:--font-size-small) text-secondary mt-1">Client retention</div></div>
            <div><div className="text-(length:--font-size-h2-mobile) font-extrabold text-primary"><AnimatedCounter value={12} /></div><div className="text-(length:--font-size-small) text-secondary mt-1">Years experience</div></div>
            <div><div className="text-(length:--font-size-h2-mobile) font-extrabold text-primary"><AnimatedCounter value={40} suffix="+" /></div><div className="text-(length:--font-size-small) text-secondary mt-1">Team members</div></div>
          </div>
        </Container>
      </section>

      {/* Case Studies */}
      <section id="work" className="py-20">
        <Container>
          <SectionHeader title="Selected work" subtitle="Projects that moved the needle for our clients." />
          <Grid cols={3} gap="lg">
            {caseStudies.map((c) => (
              <Card key={c.client} padding="lg" hover="lift">
                <div className="h-40 bg-gradient-to-br from-brand/10 via-purple/10 to-brand/5 rounded-(--radius-inner) mb-5 flex items-center justify-center">
                  <span className="text-4xl font-extrabold text-brand/20">{c.client[0]}</span>
                </div>
                <Badge color={c.color} size="sm" className="mb-3">{c.result}</Badge>
                <h3 className="text-(length:--font-size-card-title) font-bold text-primary mb-2">{c.client}</h3>
                <p className="text-(length:--font-size-small) text-secondary leading-relaxed">{c.desc}</p>
              </Card>
            ))}
          </Grid>
        </Container>
      </section>

      {/* Services */}
      <section id="services" className="py-20 bg-(--color-bg-alt)">
        <Container>
          <SectionHeader title="What we do" subtitle="End-to-end digital services tailored to your needs." />
          <ComparisonTable
            plans={[{ name: 'Startup' }, { name: 'Growth', highlighted: true }, { name: 'Enterprise' }]}
            features={[
              { name: 'Brand Strategy', values: [true, true, true] },
              { name: 'UI/UX Design', values: [true, true, true] },
              { name: 'Web Development', values: [true, true, true] },
              { name: 'Mobile App', values: [false, true, true] },
              { name: 'Marketing & SEO', values: [false, true, true] },
              { name: 'Analytics Setup', values: [false, true, true] },
              { name: 'Dedicated Team', values: [false, false, true] },
              { name: 'SLA & Support', values: [false, false, true] },
            ]}
          />
        </Container>
      </section>

      {/* Testimonials */}
      <section className="py-20">
        <Container>
          <SectionHeader title="Client stories" />
          <Grid cols={3} gap="lg">
            <TestimonialCard quote="NexusStudio didn't just build our product — they helped us rethink our entire business model. Revenue tripled." name="James Liu" role="CEO" company="TechStart" rating={5} avatarColor="brand" />
            <TestimonialCard quote="Their design sense is unmatched. Every pixel has purpose. Our conversion rate speaks for itself." name="Anna Kowalski" role="CMO" company="GreenLeaf" rating={5} avatarColor="success" />
            <TestimonialCard quote="From kickoff to launch in 8 weeks. On budget, on time, and above expectations." name="Dr. Raj Patel" role="Founder" company="MedFlow" rating={5} avatarColor="purple" />
          </Grid>
        </Container>
      </section>

      {/* CTA */}
      <section className="py-20 bg-(--color-bg-alt)">
        <Container size="sm" className="text-center">
          <h2 className="text-(length:--font-size-h3) font-extrabold text-primary tracking-tight mb-4">Let's build something great</h2>
          <p className="text-(length:--font-size-body) text-secondary mb-8">Tell us about your project. We'll get back to you within 24 hours.</p>
          <div className="flex justify-center gap-4">
            <Button size="lg">Book a free consultation</Button>
            <Button variant="secondary" size="lg">View pricing</Button>
          </div>
        </Container>
      </section>
    </div>
  )
}
