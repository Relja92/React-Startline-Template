import {
  Container, Button, Badge, Grid, SectionHeader,
  TestimonialCard, PricingCard, Toggle,
  AnimatedCounter, SocialProof, Banner,
  CodeBlock, FeatureCard,
} from '@/components/ui'
import { useState } from 'react'

export default function LandingAI() {
  const [annual, setAnnual] = useState(true)

  return (
    <div className="min-h-screen bg-(--color-bg)">
      <Banner variant="brand" dismissible>
        Announcing our Series A — <span className="font-semibold">$15M to make AI accessible for every developer</span>
      </Banner>

      {/* Nav */}
      <nav className="sticky top-0 z-(--z-sticky) bg-(--color-bg)/95 backdrop-blur-md border-b border-border">
        <Container className="h-(--size-navbar-scrolled) flex items-center justify-between">
          <span className="text-(length:--font-size-logo) font-extrabold text-primary tracking-tight">Synth<span className="text-purple">AI</span></span>
          <div className="hidden md:flex items-center gap-6">
            <a href="#features" className="text-sm font-medium text-secondary hover:text-primary transition-colors">Features</a>
            <a href="#developers" className="text-sm font-medium text-secondary hover:text-primary transition-colors">Developers</a>
            <a href="#pricing" className="text-sm font-medium text-secondary hover:text-primary transition-colors">Pricing</a>
            <a href="#" className="text-sm font-medium text-secondary hover:text-primary transition-colors">Blog</a>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm">Sign in</Button>
            <Button size="sm">Get API key</Button>
          </div>
        </Container>
      </nav>

      {/* Hero */}
      <section className="py-24 md:py-32">
        <Container className="text-center">
          <Badge color="purple" size="lg" className="mb-6" icon={<span>🤖</span>}>AI Infrastructure</Badge>
          <h1 className="text-(length:--font-size-hero-mobile) md:text-(length:--font-size-hero) font-extrabold text-primary leading-none tracking-tighter mb-6 max-w-4xl mx-auto">
            Ship AI features in minutes, not months
          </h1>
          <p className="text-(length:--font-size-body-lg) text-secondary leading-relaxed max-w-2xl mx-auto mb-10">
            One API for text generation, embeddings, classification, and more. Built for developers who want to add intelligence to their products without the ML overhead.
          </p>
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            <Button size="lg">Get free API key</Button>
            <Button variant="secondary" size="lg">Read the docs</Button>
          </div>
          <SocialProof avatars={[{ name: 'A' }, { name: 'B' }, { name: 'C' }, { name: 'D' }, { name: 'E' }]} text="10,000+ developers, 500M+ API calls/month" />
        </Container>
      </section>

      {/* Code example */}
      <section className="py-16 bg-(--color-bg-alt)">
        <Container size="sm">
          <div className="text-center mb-8">
            <h2 className="text-(length:--font-size-h3) font-extrabold text-primary tracking-tight mb-2">Three lines to intelligence</h2>
            <p className="text-(length:--font-size-body) text-secondary">Integrate in under 5 minutes. No ML experience needed.</p>
          </div>
          <CodeBlock language="typescript" title="app.ts" showCopy>{`import { SynthAI } from 'synthai'

const ai = new SynthAI({ apiKey: process.env.SYNTH_API_KEY })

const response = await ai.generate({
  prompt: "Summarize this customer feedback",
  input: customerReview,
  maxTokens: 200,
})

console.log(response.text) // "The customer is satisfied with..."
`}</CodeBlock>
        </Container>
      </section>

      {/* Features */}
      <section id="features" className="py-20">
        <Container>
          <SectionHeader title="One API, infinite possibilities" subtitle="Everything you need to add AI to your product." />
          <Grid cols={3} gap="lg">
            <FeatureCard icon={<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--color-brand)" strokeWidth="2"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" /></svg>} title="Text Generation" description="Generate human-quality text for summaries, emails, marketing copy, and more." />
            <FeatureCard icon={<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--color-brand)" strokeWidth="2"><circle cx="11" cy="11" r="8" /><path d="M21 21l-4.35-4.35" /></svg>} title="Semantic Search" description="Find relevant content using meaning, not just keywords. Vector embeddings included." iconColor="purple" />
            <FeatureCard icon={<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--color-brand)" strokeWidth="2"><path d="M22 11.08V12a10 10 0 11-5.93-9.14" /><path d="M22 4L12 14.01l-3-3" /></svg>} title="Classification" description="Categorize text, detect sentiment, flag content — with one API call." iconColor="success" />
            <FeatureCard icon={<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--color-brand)" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>} title="Content Moderation" description="Automatically detect and filter harmful content in real-time." iconColor="warning" />
            <FeatureCard icon={<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--color-brand)" strokeWidth="2"><path d="M18 20V10M12 20V4M6 20v-6" /></svg>} title="Analytics" description="Track usage, latency, and quality metrics in real-time dashboards." iconColor="neutral" />
            <FeatureCard icon={<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--color-brand)" strokeWidth="2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" /></svg>} title="Edge Deployment" description="Sub-50ms inference at the edge. Deploy models closer to your users." iconColor="purple" />
          </Grid>
        </Container>
      </section>

      {/* Stats */}
      <section id="developers" className="py-16 bg-(--color-bg-alt)">
        <Container>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div><div className="text-(length:--font-size-h2-mobile) font-extrabold text-primary"><AnimatedCounter value={500} suffix="M+" /></div><div className="text-(length:--font-size-small) text-secondary mt-1">API calls/month</div></div>
            <div><div className="text-(length:--font-size-h2-mobile) font-extrabold text-primary"><AnimatedCounter value={45} suffix="ms" /></div><div className="text-(length:--font-size-small) text-secondary mt-1">Avg latency</div></div>
            <div><div className="text-(length:--font-size-h2-mobile) font-extrabold text-primary"><AnimatedCounter value={99.99} suffix="%" decimals={2} /></div><div className="text-(length:--font-size-small) text-secondary mt-1">Uptime SLA</div></div>
            <div><div className="text-(length:--font-size-h2-mobile) font-extrabold text-primary"><AnimatedCounter value={10} suffix="K+" /></div><div className="text-(length:--font-size-small) text-secondary mt-1">Developers</div></div>
          </div>
        </Container>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20">
        <Container>
          <SectionHeader title="Pay for what you use" subtitle="Free to start. Scale without surprises." />
          <div className="flex justify-center gap-3 mb-10">
            <span className={`text-sm font-medium ${!annual ? 'text-primary' : 'text-muted'}`}>Monthly</span>
            <Toggle checked={annual} onChange={setAnnual} />
            <span className={`text-sm font-medium ${annual ? 'text-primary' : 'text-muted'}`}>Annual <Badge color="success" size="sm">2 months free</Badge></span>
          </div>
          <Grid cols={3} gap="lg">
            <PricingCard name="Hobby" price="$0" period="/free" description="For side projects" features={['10K API calls/month', '3 models', 'Community support', '1 project']} cta="Get started free" />
            <PricingCard name="Pro" price={`$${annual ? 39 : 49}`} description="For production apps" features={['500K API calls/month', 'All models', 'Priority support', 'Unlimited projects', 'Custom fine-tuning', 'Analytics dashboard']} highlighted badge="⭐ Most popular" />
            <PricingCard name="Enterprise" price="Custom" period="" description="For scale" features={['Unlimited API calls', 'Dedicated infrastructure', 'SSO & SAML', 'SLA guarantee', 'Custom models', 'Solution engineering']} />
          </Grid>
        </Container>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-(--color-bg-alt)">
        <Container>
          <SectionHeader title="Trusted by top engineering teams" />
          <Grid cols={3} gap="lg">
            <TestimonialCard quote="SynthAI's API is the most developer-friendly AI service we've used. Integration took 15 minutes." name="Wei Zhang" role="CTO" company="Notion" rating={5} avatarColor="brand" />
            <TestimonialCard quote="We moved from OpenAI to SynthAI and saw 3x lower latency with better reliability. The edge deployment is a game changer." name="Aisha Mohammed" role="Staff Eng" company="Vercel" rating={5} avatarColor="purple" />
            <TestimonialCard quote="The classification API saved us months of ML work. We went from idea to production feature in one sprint." name="Carlos Rivera" role="ML Lead" company="Stripe" rating={5} avatarColor="success" />
          </Grid>
        </Container>
      </section>

      {/* CTA */}
      <section className="py-20">
        <Container size="sm" className="text-center">
          <h2 className="text-(length:--font-size-h3) font-extrabold text-primary tracking-tight mb-4">Start building with AI today</h2>
          <p className="text-(length:--font-size-body) text-secondary mb-8">Free API key, no credit card required. Ship your first AI feature in minutes.</p>
          <div className="flex justify-center gap-4">
            <Button size="lg">Get free API key</Button>
            <Button variant="secondary" size="lg">Read the docs</Button>
          </div>
        </Container>
      </section>
    </div>
  )
}
