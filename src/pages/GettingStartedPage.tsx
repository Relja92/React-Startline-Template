import { Container, Card, Badge, Callout, CodeBlock, CheckList, Kbd } from '@/components/ui'

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-24 mb-16">
      <h2 className="text-(length:--font-size-h3) font-extrabold text-primary tracking-tight mb-6">{title}</h2>
      {children}
    </section>
  )
}

const navItems = ['Quick Start', 'Project Structure', 'Clean Slate', 'Customizing', 'Adding Pages', 'Connecting API', 'Deploying']

export default function GettingStartedPage() {
  return (
    <div className="min-h-screen bg-(--color-bg)">
      <Container className="py-12">
        <div className="flex gap-10">
          {/* Sidebar */}
          <aside className="hidden lg:block w-[160px] flex-shrink-0">
            <div className="sticky top-24 space-y-1">
              <div className="text-(length:--font-size-micro) font-semibold text-muted uppercase tracking-(--tracking-label) mb-3">On this page</div>
              {navItems.map((item) => (
                <a key={item} href={`#${item.toLowerCase().replace(/ /g, '-')}`} className="block text-(length:--font-size-small) text-secondary hover:text-brand transition-colors py-1">
                  {item}
                </a>
              ))}
            </div>
          </aside>

          {/* Content */}
          <main className="flex-1 min-w-0 max-w-3xl">
            <Badge color="brand" size="md" className="mb-4">Guide</Badge>
            <h1 className="text-(length:--font-size-hero-mobile) font-extrabold text-primary tracking-tighter mb-4">Getting Started</h1>
            <p className="text-(length:--font-size-body-lg) text-secondary mb-12">
              How to set up a new project from Startline, what to keep, what to delete, and how to make it yours.
            </p>

            {/* ─── QUICK START ─── */}
            <Section id="quick-start" title="Quick Start">
              <CodeBlock title="Terminal" language="bash" showCopy>{`# Clone and install
git clone https://github.com/Relja92/React-Startline-Template.git my-project
cd my-project
npm install

# Copy environment variables
cp .env.example .env

# Start development
npm run dev`}</CodeBlock>

              <p className="text-(length:--font-size-body-sm) text-secondary mt-4 mb-4">Open <code className="bg-(--color-bg-subtle) px-1.5 py-0.5 rounded font-mono text-(length:--font-size-tag)">http://localhost:5173</code> — you'll see the home page with links to everything.</p>

              <Card padding="md" className="bg-(--color-bg-alt)">
                <h4 className="text-(length:--font-size-body-xs) font-semibold text-primary mb-2">Available scripts</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-(length:--font-size-small)">
                  {[
                    ['npm run dev', 'Start dev server'],
                    ['npm run build', 'Type-check + build'],
                    ['npm run test', 'Run tests (watch)'],
                    ['npm run test:run', 'Run tests (once)'],
                    ['npm run lint', 'Run ESLint'],
                    ['npm run format', 'Format with Prettier'],
                  ].map(([cmd, desc]) => (
                    <div key={cmd} className="flex items-center justify-between py-1">
                      <code className="font-mono text-primary">{cmd}</code>
                      <span className="text-muted">{desc}</span>
                    </div>
                  ))}
                </div>
              </Card>
            </Section>

            {/* ─── PROJECT STRUCTURE ─── */}
            <Section id="project-structure" title="Project Structure">
              <CodeBlock title="src/" language="text" showCopy>{`src/
├── components/
│   ├── ui/                  # 100+ design system components
│   ├── ErrorBoundary.tsx    # Global error handler
│   ├── ScrollToTop.tsx      # Scroll reset on navigate
│   ├── PageLoader.tsx       # Lazy loading spinner
│   ├── GlobalCommandPalette # ⌘K navigation
│   ├── SupportButton.tsx    # Donation modal
│   └── SiteHeader.tsx       # Template navigation header
│
├── shared/                  # @startline/shared
│   ├── api/                 # Axios client + query keys
│   ├── hooks/               # useDebounce, usePagination
│   ├── store/               # Global Jotai atoms
│   ├── types/               # Shared TypeScript types
│   └── utils/               # Formatting helpers
│
├── features/                # Example feature modules
│   ├── members/             # CRUD with real API
│   ├── notifications/       # Client-only Jotai
│   ├── analytics/           # Read-only queries
│   └── social/              # Social platform data layer
│
├── pages/                   # All route pages
│   ├── auth/                # Login, Signup, Forgot Password
│   ├── admin/               # Admin dashboard (12 pages)
│   ├── social/              # Social platform (9 pages)
│   ├── landing/             # Landing page sections
│   ├── OnboardingPage.tsx   # 4-step setup wizard
│   ├── AccountPage.tsx      # Account settings
│   └── *.tsx                # Other top-level pages
│
├── playground/              # Component playground registry
├── hooks/                   # App-level hooks
├── lib/                     # Utilities (cn, routes, themes)
├── index.css                # Design tokens (@theme)
├── themes.css               # Theme overrides
├── App.tsx                   # Router + providers
└── main.tsx                  # Entry point`}</CodeBlock>
            </Section>

            {/* ─── CLEAN SLATE ─── */}
            <Section id="clean-slate" title="Starting with a Clean Slate">
              <p className="text-(length:--font-size-body-sm) text-secondary mb-6">
                To start a fresh project using only the design system and architecture, delete the example content and keep the foundation.
              </p>

              <Callout variant="brand" icon="💡">
                Don't delete everything at once. Remove one section at a time, run <code className="font-mono">npm run build</code> after each step to catch broken imports.
              </Callout>

              <h3 className="text-(length:--font-size-card-title-sm) font-bold text-primary mt-8 mb-4">Step 1: Delete example pages</h3>
              <p className="text-(length:--font-size-body-sm) text-secondary mb-3">Remove the template pages you don't need:</p>
              <CodeBlock title="Terminal" language="bash" showCopy>{`# Delete admin template (if not needed)
rm -rf src/pages/admin

# Delete social template (if not needed)
rm -rf src/pages/social

# Delete auth pages (if building your own)
rm -rf src/pages/auth

# Delete standalone pages (if not needed)
rm -f src/pages/OnboardingPage.tsx
rm -f src/pages/AccountPage.tsx

# Delete landing pages (if not needed)
rm -rf src/pages/landing
rm -f src/pages/Landing.tsx src/pages/LandingSaas.tsx
rm -f src/pages/LandingAgency.tsx src/pages/LandingAI.tsx

# Delete demo/docs pages (if not needed)
rm -f src/pages/PlaygroundPage.tsx
rm -f src/pages/DesignTokensPage.tsx
rm -f src/pages/ArchitecturePage.tsx`}</CodeBlock>

              <h3 className="text-(length:--font-size-card-title-sm) font-bold text-primary mt-8 mb-4">Step 2: Delete example features</h3>
              <p className="text-(length:--font-size-body-sm) text-secondary mb-3">These are demo features — delete them and create your own:</p>
              <CodeBlock title="Terminal" language="bash" showCopy>{`# Delete all example features
rm -rf src/features/members
rm -rf src/features/notifications
rm -rf src/features/analytics
rm -rf src/features/social

# Delete playground registry
rm -rf src/playground`}</CodeBlock>

              <h3 className="text-(length:--font-size-card-title-sm) font-bold text-primary mt-8 mb-4">Step 3: Clean up the router</h3>
              <p className="text-(length:--font-size-body-sm) text-secondary mb-3">Open <code className="font-mono bg-(--color-bg-subtle) px-1.5 py-0.5 rounded text-(length:--font-size-tag)">src/App.tsx</code> and remove the lazy imports and routes for deleted pages. Keep the structure:</p>
              <CodeBlock title="src/App.tsx" language="tsx" showCopy>{`// Keep these
import { ErrorBoundary } from './components/ErrorBoundary'
import { ScrollToTop } from './components/ScrollToTop'
import { PageLoader } from './components/PageLoader'

// Add your pages
const Dashboard = lazy(() => import('./pages/Dashboard'))

function App() {
  return (
    <ErrorBoundary>
      <ToastProvider>
        <BrowserRouter>
          <ScrollToTop />
          <Suspense fallback={<PageLoader />}>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              {/* Your routes */}
            </Routes>
          </Suspense>
          <ThemeSwitcher />
        </BrowserRouter>
      </ToastProvider>
    </ErrorBoundary>
  )
}`}</CodeBlock>

              <h3 className="text-(length:--font-size-card-title-sm) font-bold text-primary mt-8 mb-4">Step 4: Clean up routes and navigation</h3>
              <CodeBlock title="Terminal" language="bash" showCopy>{`# Remove template-specific files
rm -f src/components/SiteHeader.tsx      # Template nav (not needed in your app)
rm -f src/components/GlobalCommandPalette.tsx  # Wire up your own
rm -f src/lib/themes.ts                   # Only if not using theme switcher
rm -f src/themes.css                      # Only if not using themes`}</CodeBlock>

              <h3 className="text-(length:--font-size-card-title-sm) font-bold text-primary mt-8 mb-4">What to KEEP</h3>
              <CheckList items={[
                'src/components/ui/ — the entire design system (100+ components)',
                'src/shared/ — API client, hooks, store, types, utils',
                'src/hooks/ — useScrollReveal, useScrolled, useMediaQuery, usePageTitle',
                'src/lib/cn.ts — class merging utility',
                'src/index.css — design tokens',
                'src/components/ErrorBoundary.tsx — error handling',
                'src/components/ScrollToTop.tsx — scroll behavior',
                'src/components/PageLoader.tsx — loading state',
                'src/components/SupportButton.tsx — donation modal',
                'src/main.tsx — Jotai store + QueryClient setup',
                'tsconfig.json, vite.config.js — path aliases configured',
                '.env.example, .prettierrc, eslint.config.js — tooling',
              ]} columns={1} size="sm" />
            </Section>

            {/* ─── CUSTOMIZING ─── */}
            <Section id="customizing" title="Customizing the Design System">
              <h3 className="text-(length:--font-size-card-title-sm) font-bold text-primary mb-4">Change brand colors</h3>
              <p className="text-(length:--font-size-body-sm) text-secondary mb-3">Open <code className="font-mono bg-(--color-bg-subtle) px-1.5 py-0.5 rounded text-(length:--font-size-tag)">src/index.css</code> and edit the <code className="font-mono bg-(--color-bg-subtle) px-1.5 py-0.5 rounded text-(length:--font-size-tag)">@theme</code> block:</p>
              <CodeBlock title="src/index.css" language="css" showCopy>{`@theme {
  --color-brand: #your-color;        /* Primary accent */
  --color-brand-hover: #darker;      /* Hover state */
  --color-brand-soft: #lighter;      /* Soft backgrounds */
  /* ... all other tokens */
}`}</CodeBlock>
              <p className="text-(length:--font-size-body-sm) text-secondary mt-4">Or use the <a href="/showcase" className="text-brand font-medium hover:underline">Design Token Customizer</a> to generate the complete CSS visually.</p>

              <h3 className="text-(length:--font-size-card-title-sm) font-bold text-primary mt-8 mb-4">Change the font</h3>
              <CodeBlock title="index.html" language="html" showCopy>{`<!-- Replace the Google Fonts link -->
<link href="https://fonts.googleapis.com/css2?family=YOUR+FONT:wght@400;500;600;700;800&display=swap" rel="stylesheet" />

<!-- Then in src/index.css: -->
--font-sans: 'Your Font', -apple-system, sans-serif;`}</CodeBlock>
            </Section>

            {/* ─── ADDING PAGES ─── */}
            <Section id="adding-pages" title="Adding Pages">
              <CodeBlock title="src/pages/Dashboard.tsx" language="tsx" showCopy>{`import { Container, Card, Grid, StatCard } from '@/components/ui'

export default function Dashboard() {
  return (
    <Container className="py-10">
      <h1 className="text-(length:--font-size-h2) font-extrabold text-primary mb-6">
        Dashboard
      </h1>
      <Grid cols={4} gap="sm">
        <StatCard label="Revenue" value="$12,458" change="+23%" trend="up" />
        <StatCard label="Users" value="1,247" change="+12%" trend="up" />
      </Grid>
    </Container>
  )
}`}</CodeBlock>
              <p className="text-(length:--font-size-body-sm) text-secondary mt-4 mb-3">Then add the route in <code className="font-mono bg-(--color-bg-subtle) px-1.5 py-0.5 rounded text-(length:--font-size-tag)">App.tsx</code>:</p>
              <CodeBlock title="src/App.tsx" language="tsx" showCopy>{`const Dashboard = lazy(() => import('./pages/Dashboard'))

<Route path="/dashboard" element={<Dashboard />} />`}</CodeBlock>
            </Section>

            {/* ─── CONNECTING API ─── */}
            <Section id="connecting-api" title="Connecting Your Own API">
              <p className="text-(length:--font-size-body-sm) text-secondary mb-4">The template uses DummyJSON for demo data. To connect your own backend:</p>

              <h3 className="text-(length:--font-size-card-title-sm) font-bold text-primary mb-4">1. Change the API URL</h3>
              <CodeBlock title=".env" language="bash" showCopy>{`VITE_API_URL=https://your-api.com`}</CodeBlock>

              <h3 className="text-(length:--font-size-card-title-sm) font-bold text-primary mt-6 mb-4">2. Add auth headers (if needed)</h3>
              <CodeBlock title="src/shared/api/client.ts" language="tsx" showCopy>{`import axios from 'axios'

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
})

// Add auth token to every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('auth-token')
  if (token) config.headers.Authorization = \`Bearer \${token}\`
  return config
})`}</CodeBlock>

              <h3 className="text-(length:--font-size-card-title-sm) font-bold text-primary mt-6 mb-4">3. Create a feature</h3>
              <CodeBlock title="Terminal" language="bash" showCopy>{`mkdir -p src/features/products/{api,components,hooks,store,types}`}</CodeBlock>
              <p className="text-(length:--font-size-body-sm) text-secondary mt-3">See the <a href="/architecture" className="text-brand font-medium hover:underline">Architecture Guide</a> for the full pattern.</p>
            </Section>

            {/* ─── DEPLOYING ─── */}
            <Section id="deploying" title="Deploying">
              <h3 className="text-(length:--font-size-card-title-sm) font-bold text-primary mb-4">Vercel</h3>
              <CodeBlock title="Terminal" language="bash" showCopy>{`npm install -g vercel
vercel`}</CodeBlock>

              <h3 className="text-(length:--font-size-card-title-sm) font-bold text-primary mt-6 mb-4">Netlify</h3>
              <CodeBlock title="Terminal" language="bash" showCopy>{`npm run build
# Upload the dist/ folder to Netlify`}</CodeBlock>
              <p className="text-(length:--font-size-body-sm) text-secondary mt-3">Add a <code className="font-mono bg-(--color-bg-subtle) px-1.5 py-0.5 rounded text-(length:--font-size-tag)">_redirects</code> file in <code className="font-mono bg-(--color-bg-subtle) px-1.5 py-0.5 rounded text-(length:--font-size-tag)">public/</code> for SPA routing:</p>
              <CodeBlock title="public/_redirects" language="text" showCopy>{`/*    /index.html   200`}</CodeBlock>

              <Callout variant="brand" icon="✅" className="mt-6">
                That's it! You have a production-ready React app with a complete design system, tested components, and clean architecture. Build something great.
              </Callout>
            </Section>

            <div className="text-center pb-8">
              <p className="text-(length:--font-size-small) text-muted">Press <Kbd>⌘</Kbd> + <Kbd>K</Kbd> to navigate anywhere</p>
            </div>
          </main>
        </div>
      </Container>
    </div>
  )
}
