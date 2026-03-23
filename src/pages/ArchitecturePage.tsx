import { Badge, Card, Callout, Divider } from '@/components/ui'

function CodeBlock({ children, title }: { children: string; title?: string }) {
  return (
    <div className="mb-6">
      {title && (
        <div className="bg-primary text-muted text-[12px] font-mono px-4 py-1.5 rounded-t-(--radius-inner) border-b border-white/10">
          {title}
        </div>
      )}
      <pre className={`bg-primary text-bg-subtle ${title ? 'rounded-b-(--radius-inner)' : 'rounded-(--radius-inner)'} p-5 overflow-x-auto text-[13px] leading-[1.8]`}>
        <code>{children}</code>
      </pre>
    </div>
  )
}

function SectionTitle({ id, children }: { id: string; children: string }) {
  return (
    <h2 id={id} className="text-(length:--font-size-h3) font-extrabold text-primary tracking-tight mt-16 mb-6 scroll-mt-24">
      {children}
    </h2>
  )
}

function SubSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-8">
      <h3 className="text-(length:--font-size-feature-title) font-bold text-primary mb-3">{title}</h3>
      {children}
    </div>
  )
}

function InlineCode({ children }: { children: string }) {
  return <code className="text-(length:--font-size-tag) bg-bg-subtle px-1.5 py-0.5 rounded font-mono">{children}</code>
}

const tocItems = [
  'Tech Stack',
  'Folder Structure',
  'Design Tokens',
  'Theming',
  'Component Library',
  'Routing',
  'State Management',
  'Data Fetching',
  'Feature Architecture',
  'Testing',
  'Infrastructure',
  'Adding a Feature',
]

export default function ArchitecturePage() {
  return (
    <div className="min-h-screen bg-(--color-bg)">
      <div className="max-w-(--size-container) mx-auto px-7 py-12 flex gap-12">
        {/* Sidebar TOC */}
        <aside className="hidden lg:block w-[180px] flex-shrink-0">
          <div className="sticky top-24 space-y-2">
            <h4 className="text-(length:--font-size-micro) font-semibold text-muted uppercase tracking-(--tracking-label) mb-3">On this page</h4>
            {tocItems.map((item) => (
              <a key={item} href={`#${item.toLowerCase().replace(/ /g, '-')}`} className="block text-(length:--font-size-small) text-secondary hover:text-brand transition-colors py-0.5">
                {item}
              </a>
            ))}
          </div>
        </aside>

        {/* Content */}
        <main className="flex-1 min-w-0 max-w-3xl">
          <h1 className="text-(length:--font-size-hero-mobile) font-extrabold text-primary tracking-tighter mb-4">
            Architecture Guide
          </h1>
          <p className="text-(length:--font-size-body-lg) text-secondary mb-8">
            Everything you need to know about how Startline is built — from design tokens to feature architecture to deployment.
          </p>

          <div className="flex flex-wrap gap-3 mb-12">
            <Badge color="brand" size="md">React 19</Badge>
            <Badge color="purple" size="md">TypeScript</Badge>
            <Badge color="success" size="md">Tailwind v4</Badge>
            <Badge color="warning" size="md">Jotai</Badge>
            <Badge color="neutral" size="md">Vite</Badge>
          </div>

          {/* ─── TECH STACK ─── */}
          <SectionTitle id="tech-stack">Tech Stack</SectionTitle>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <Card padding="md">
              <h4 className="text-(length:--font-size-body-xs) font-bold text-primary mb-2">Core</h4>
              <ul className="text-(length:--font-size-small) text-secondary space-y-1">
                <li>• <strong>React 19</strong> + TypeScript</li>
                <li>• <strong>Vite</strong> — build tool + dev server</li>
                <li>• <strong>Tailwind CSS v4</strong> — utility-first styles</li>
                <li>• <strong>React Router v7</strong> — client-side routing</li>
              </ul>
            </Card>
            <Card padding="md">
              <h4 className="text-(length:--font-size-body-xs) font-bold text-primary mb-2">State & Data</h4>
              <ul className="text-(length:--font-size-small) text-secondary space-y-1">
                <li>• <strong>Jotai</strong> — atomic client state</li>
                <li>• <strong>jotai-tanstack-query</strong> — server state as atoms</li>
                <li>• <strong>Axios</strong> — HTTP client</li>
                <li>• <strong>DummyJSON</strong> — demo API (swappable)</li>
              </ul>
            </Card>
            <Card padding="md">
              <h4 className="text-(length:--font-size-body-xs) font-bold text-primary mb-2">Quality</h4>
              <ul className="text-(length:--font-size-small) text-secondary space-y-1">
                <li>• <strong>Vitest</strong> — unit + component testing</li>
                <li>• <strong>Testing Library</strong> — DOM assertions</li>
                <li>• <strong>ESLint</strong> — linting</li>
                <li>• <strong>Prettier</strong> — formatting</li>
              </ul>
            </Card>
            <Card padding="md">
              <h4 className="text-(length:--font-size-body-xs) font-bold text-primary mb-2">Utilities</h4>
              <ul className="text-(length:--font-size-small) text-secondary space-y-1">
                <li>• <strong>clsx + tailwind-merge</strong> — class merging</li>
                <li>• <strong>Path aliases</strong> — <InlineCode>@/</InlineCode> and <InlineCode>@startline/shared</InlineCode></li>
              </ul>
            </Card>
          </div>

          {/* ─── FOLDER STRUCTURE ─── */}
          <SectionTitle id="folder-structure">Folder Structure</SectionTitle>
          <CodeBlock>{`src/
├── index.css                        # Design tokens (@theme block)
├── themes.css                       # 10 theme overrides ([data-theme])
├── main.tsx                         # Entry: Jotai Provider + QueryClient setup
├── App.tsx                          # Router + global wrappers
│
├── components/
│   ├── ui/                          # 100+ design system components
│   │   ├── Button.tsx               #   primitives, data display, layout, feedback
│   │   ├── Card.tsx                 #   all use design tokens via Tailwind v4
│   │   ├── Modal.tsx                #   framework-agnostic (no React Router dep)
│   │   ├── Charts.tsx               #   LineChart, BarChart, DonutChart
│   │   ├── AppShell.tsx             #   full dashboard shell (sidebar + header + content)
│   │   ├── Sidebar.tsx              #   accepts renderLink for SPA navigation
│   │   └── index.ts                 #   barrel export
│   │
│   ├── SiteHeader.tsx               # Global nav (design system pages only)
│   ├── ErrorBoundary.tsx            # Catches runtime errors with fallback UI
│   ├── ScrollToTop.tsx              # Scrolls to top on route change
│   ├── PageLoader.tsx               # Full-page loading spinner (Suspense fallback)
│   └── GlobalCommandPalette.tsx     # Cmd+K navigation palette
│
├── shared/                          # @startline/shared — cross-feature code
│   ├── api/
│   │   ├── client.ts                #   Axios instance (DummyJSON, configurable)
│   │   └── queryKeys.ts             #   Centralized cache key factory
│   ├── hooks/
│   │   ├── useDebounce.ts           #   Debounce values for search inputs
│   │   └── usePagination.ts         #   Pagination logic (page, limit, skip)
│   ├── store/index.ts               #   Global atoms (theme, auth, sidebar, command palette)
│   ├── types/index.ts               #   Shared TypeScript interfaces
│   ├── utils/index.ts               #   formatCurrency, formatDate, generateId
│   └── index.ts                     #   Barrel export — import from here
│
├── features/                        # Self-contained feature modules
│   ├── members/                     #   CRUD example (atomWithQuery + atomWithMutation)
│   ├── notifications/               #   Client-only state (pure Jotai atoms)
│   ├── analytics/                   #   Read-only data (atomWithQuery)
│   └── social/                      #   Social platform data layer
│
├── pages/
│   ├── auth/                        # Auth pages
│   │   ├── LoginPage.tsx            #   Email + social login
│   │   ├── SignupPage.tsx           #   Registration with terms
│   │   └── ForgotPasswordPage.tsx   #   Password reset flow
│   ├── HomePage.tsx                 # Product showcase / landing
│   ├── OnboardingPage.tsx           # 4-step setup wizard
│   ├── AccountPage.tsx              # Account settings (profile, security, prefs)
│   ├── Landing.tsx                  # Community landing page
│   ├── LandingSaas.tsx              # SaaS landing template
│   ├── LandingAgency.tsx            # Agency landing template
│   ├── LandingAI.tsx                # AI platform landing template
│   ├── DesignTokensPage.tsx         # Token customizer + live preview
│   ├── ArchitecturePage.tsx         # This page
│   ├── PlaygroundPage.tsx           # Component playground (105+ demos)
│   ├── GettingStartedPage.tsx       # Setup guide
│   ├── NotFoundPage.tsx             # 404 page
│   ├── admin/                       # Admin dashboard (12 pages + layout)
│   │   ├── AdminLayout.tsx          #   AppShell + Sidebar + Outlet
│   │   ├── AdminDashboard.tsx       #   Overview with stats + charts
│   │   ├── AdminAnalytics.tsx       #   Charts (line, bar, donut)
│   │   ├── AdminUsers.tsx           #   User management table
│   │   ├── AdminUserDetail.tsx      #   Single user view
│   │   ├── AdminContent.tsx         #   CMS content list
│   │   ├── AdminContentEditor.tsx   #   Rich text editor
│   │   ├── AdminBoard.tsx           #   Kanban board (drag & drop)
│   │   ├── AdminCalendar.tsx        #   Monthly calendar with events
│   │   ├── AdminBilling.tsx         #   Plans + invoices
│   │   ├── AdminSettings.tsx        #   App settings form
│   │   ├── AdminTeam.tsx            #   Team management
│   │   └── AdminAudit.tsx           #   Audit log table
│   └── social/                      # Social platform (9 pages + layout)
│       ├── SocialLayout.tsx         #   Sidebar + bottom tabs (mobile)
│       ├── SocialFeed.tsx           #   Instagram-like feed with stories
│       ├── SocialExplore.tsx        #   Explore grid
│       ├── SocialPostDetail.tsx     #   Single post view
│       ├── SocialReels.tsx          #   Reels/short video page
│       ├── SocialMessages.tsx       #   Chat interface
│       ├── SocialNotifications.tsx  #   Activity feed
│       ├── SocialCreate.tsx         #   Create post form
│       ├── SocialProfile.tsx        #   User profile page
│       └── SocialSettings.tsx       #   Account settings
│
├── hooks/                           # App-level hooks
│   ├── useScrollReveal.ts           #   IntersectionObserver scroll animations
│   ├── useScrolled.ts              #   Track if page is scrolled (navbar)
│   ├── useMediaQuery.ts            #   Responsive breakpoint detection
│   ├── usePageTitle.ts             #   Set document title per route
│   ├── useApiErrorHandler.ts       #   Global API error handling
│   └── useGlobalShortcuts.ts       #   Keyboard shortcut registration
│
├── lib/
│   ├── cn.ts                        # clsx + twMerge utility
│   ├── routes.ts                    # Route constants + page titles
│   └── themes.ts                    # Theme metadata for ThemeSwitcher
│
└── playground/                      # Component playground registry
    └── registry.tsx                 # 105+ component demo entries`}</CodeBlock>

          {/* ─── DESIGN TOKENS ─── */}
          <SectionTitle id="design-tokens">Design Tokens</SectionTitle>
          <p className="text-(length:--font-size-body-sm) text-secondary leading-relaxed mb-4">
            Every visual decision lives in <InlineCode>src/index.css</InlineCode> inside a Tailwind v4 <InlineCode>@theme</InlineCode> block. Change the tokens — the entire UI updates. No component files need to change.
          </p>

          <SubSection title="Token Categories">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
              {[
                { name: 'Colors', tokens: '--color-brand, --color-primary, --color-bg, --color-error...', desc: 'Brand, semantic, text, surface, border' },
                { name: 'Typography', tokens: '--font-size-hero, --font-size-body, --font-size-small...', desc: 'Font families + 20-step size scale' },
                { name: 'Spacing', tokens: '--space-4, --space-card-padding, --space-section-y...', desc: 'Numeric scale + semantic named spacing' },
                { name: 'Sizing', tokens: '--size-container, --size-navbar, --size-icon-md...', desc: 'Containers, chrome, icons, avatars' },
                { name: 'Radius', tokens: '--radius-sm, --radius-card, --radius-pill...', desc: '12-step shape scale' },
                { name: 'Shadows', tokens: '--shadow-sm, --shadow-lg, --shadow-btn...', desc: 'Elevation scale + brand shadows' },
                { name: 'Z-Index', tokens: '--z-dropdown, --z-modal, --z-toast...', desc: 'Named stacking order' },
                { name: 'Motion', tokens: '--duration-fast, --ease-spring...', desc: 'Transition timing + easing' },
              ].map((cat) => (
                <div key={cat.name} className="bg-bg-alt rounded-(--radius-inner) p-3">
                  <div className="text-(length:--font-size-body-xs) font-bold text-primary">{cat.name}</div>
                  <div className="text-(length:--font-size-small) text-secondary mt-0.5">{cat.desc}</div>
                  <code className="text-(length:--font-size-micro) text-muted mt-1 block">{cat.tokens}</code>
                </div>
              ))}
            </div>
          </SubSection>

          <SubSection title="How Components Use Tokens">
            <p className="text-(length:--font-size-body-sm) text-secondary leading-relaxed mb-3">
              Components reference tokens through Tailwind v4's CSS variable syntax:
            </p>
            <CodeBlock title="Tailwind v4 token syntax">{`// Font size — uses length: prefix for CSS custom properties
<h1 className="text-(length:--font-size-hero)">

// Spacing — structural padding via tokens
<div className="p-(--space-card-padding)">
<input className="px-(--space-input-x) py-(--space-input-y)">

// Radius, shadow, duration, z-index
<div className="rounded-(--radius-card) shadow-(--shadow-lg)">
<div className="duration-(--duration-moderate) z-(--z-modal)">

// Colors — Tailwind resolves --color-* automatically
<p className="text-brand bg-brand-soft border-border">
<button className="opacity-(--opacity-disabled)">`}</CodeBlock>
          </SubSection>

          <SubSection title="What's Tokenized vs. What Uses Tailwind Defaults">
            <Callout variant="default" icon="📏">
              Only values that represent <strong>brand decisions</strong> are tokenized. Everything else uses Tailwind defaults.
            </Callout>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
              <Card padding="md" className="border-brand/30">
                <h4 className="text-(length:--font-size-body-xs) font-bold text-primary mb-2">Tokenized (brand decisions)</h4>
                <ul className="text-(length:--font-size-small) text-secondary space-y-1">
                  <li>• Colors (brand, semantic, surface)</li>
                  <li>• Font sizes (the actual scale values)</li>
                  <li>• Structural spacing (card padding, section gaps)</li>
                  <li>• Container widths, navbar height</li>
                  <li>• Border radius scale</li>
                  <li>• Shadow scale</li>
                  <li>• Z-index layers</li>
                  <li>• Transition timing</li>
                </ul>
              </Card>
              <Card padding="md" className="border-secondary/30">
                <h4 className="text-(length:--font-size-body-xs) font-bold text-primary mb-2">Tailwind defaults (not tokenized)</h4>
                <ul className="text-(length:--font-size-small) text-secondary space-y-1">
                  <li>• Font weights (<InlineCode>font-bold</InlineCode>, <InlineCode>font-semibold</InlineCode>)</li>
                  <li>• Line heights (<InlineCode>leading-relaxed</InlineCode>, <InlineCode>leading-none</InlineCode>)</li>
                  <li>• Letter spacing (<InlineCode>tracking-tight</InlineCode>, <InlineCode>tracking-tighter</InlineCode>)</li>
                  <li>• Micro spacing (<InlineCode>gap-4</InlineCode>, <InlineCode>mb-2</InlineCode>, <InlineCode>p-3</InlineCode>)</li>
                  <li>• Flexbox / grid utilities</li>
                  <li>• Width / height utilities</li>
                </ul>
              </Card>
            </div>
          </SubSection>

          <SubSection title="Color Naming Convention">
            <p className="text-(length:--font-size-body-sm) text-secondary leading-relaxed mb-3">
              Colors are named by <strong>purpose</strong>, not by hue. This lets you re-brand without renaming classes.
            </p>
            <CodeBlock>{`--color-brand       # Accent color (blue, purple, green — your choice)
--color-brand-hover # Darker brand for hover states
--color-brand-soft  # Light tint for backgrounds
--color-brand-ring  # Transparent ring for focus states

--color-primary     # Main text color (near-black)
--color-secondary   # Supporting text (gray)
--color-muted       # De-emphasized text (lighter gray)

--color-bg          # Page background
--color-bg-alt      # Alternating section background
--color-bg-subtle   # Subtle surface (code blocks, tags)
--color-bg-hover    # Hover state background`}</CodeBlock>
          </SubSection>

          {/* ─── THEMING ─── */}
          <SectionTitle id="theming">Theming</SectionTitle>
          <p className="text-(length:--font-size-body-sm) text-secondary leading-relaxed mb-4">
            Startline ships with <strong>10 themes</strong> defined in <InlineCode>src/themes.css</InlineCode>. Each theme overrides color tokens using a <InlineCode>[data-theme]</InlineCode> CSS selector. Spacing, typography, radius, and shadows stay consistent across all themes.
          </p>

          <CodeBlock title="themes.css — example theme override">{`[data-theme="midnight"] {
  --color-brand: #6366f1;
  --color-brand-hover: #4f46e5;
  --color-brand-soft: rgba(99, 102, 241, 0.15);
  --color-brand-ring: rgba(99, 102, 241, 0.2);

  --color-primary: #f1f5f9;     /* light text on dark bg */
  --color-secondary: #94a3b8;
  --color-bg: #0f172a;          /* dark background */
  --color-bg-alt: #1e293b;
  /* ... only colors change, everything else inherits */
}`}</CodeBlock>

          <SubSection title="How Theme Switching Works">
            <ol className="list-decimal list-inside text-(length:--font-size-body-sm) text-secondary space-y-2 mb-4">
              <li><InlineCode>ThemeSwitcher</InlineCode> component (floating button, bottom-right) sets <InlineCode>data-theme</InlineCode> on <InlineCode>{'<html>'}</InlineCode></li>
              <li>CSS cascade applies the matching <InlineCode>[data-theme]</InlineCode> overrides</li>
              <li>Selected theme persists in <InlineCode>localStorage</InlineCode></li>
              <li>All components automatically update — no prop changes needed</li>
            </ol>
          </SubSection>

          <SubSection title="Creating a Custom Theme">
            <p className="text-(length:--font-size-body-sm) text-secondary leading-relaxed mb-3">
              Add a new block in <InlineCode>themes.css</InlineCode> and register it in <InlineCode>src/lib/themes.ts</InlineCode>:
            </p>
            <CodeBlock title="Adding a theme">{`/* 1. Add to themes.css */
[data-theme="your-brand"] {
  --color-brand: #e11d48;
  --color-brand-hover: #be123c;
  --color-brand-soft: rgba(225, 29, 72, 0.12);
  --color-brand-ring: rgba(225, 29, 72, 0.18);
  /* override any other color tokens as needed */
}

// 2. Register in src/lib/themes.ts
{ id: 'your-brand', name: 'Your Brand', color: '#e11d48' }`}</CodeBlock>
            <Callout variant="brand" icon="💡">
              Use the <strong>Design Tokens</strong> page (<InlineCode>/showcase</InlineCode>) to visually customize tokens and export a complete <InlineCode>index.css</InlineCode> and <InlineCode>themes.css</InlineCode>.
            </Callout>
          </SubSection>

          {/* ─── COMPONENT LIBRARY ─── */}
          <SectionTitle id="component-library">Component Library</SectionTitle>
          <p className="text-(length:--font-size-body-sm) text-secondary leading-relaxed mb-4">
            100+ components in <InlineCode>src/components/ui/</InlineCode>, all exported from a single barrel file. Every component uses design tokens — no hardcoded colors or sizes.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-6">
            {[
              { group: 'Primitives', items: 'Button, Input, Select, Textarea, Toggle, Checkbox, Radio, NumberInput, PinInput, SearchInput, FileUpload' },
              { group: 'Data Display', items: 'Card, Badge, Avatar, AvatarGroup, Tag, Code, CodeBlock, DataTable, Stat, AnimatedCounter, ProgressBar, Skeleton' },
              { group: 'Charts', items: 'LineChart, BarChart, DonutChart' },
              { group: 'Feedback', items: 'Alert, Toast, ToastProvider, Callout, Spinner, Banner, CookieBanner, EmptyState' },
              { group: 'Overlay', items: 'Modal, Drawer, DropdownMenu, CommandPalette, Tooltip, Popover' },
              { group: 'Layout', items: 'Container, Grid, Divider, AppShell, Sidebar, Breadcrumb, Accordion, Tabs, SectionWrapper, SectionHeader' },
              { group: 'Templates', items: 'PricingCard, TestimonialCard, FeatureCard, SocialProof, Footer, FormField, Timeline, Marquee' },
            ].map((g) => (
              <div key={g.group} className="bg-bg-alt rounded-(--radius-inner) p-3">
                <div className="text-(length:--font-size-body-xs) font-bold text-primary mb-1">{g.group}</div>
                <div className="text-(length:--font-size-small) text-secondary">{g.items}</div>
              </div>
            ))}
          </div>

          <SubSection title="Usage Pattern">
            <CodeBlock title="Importing components">{`// Import from barrel — never reach into individual files
import { Button, Card, Modal, Badge } from '@/components/ui'

// Components accept standard props + design-system variants
<Button variant="primary" size="lg" disabled>Save</Button>
<Card padding="lg" hoverable>Content</Card>
<Badge color="success" size="sm">Active</Badge>
<Modal open={isOpen} onClose={close} title="Confirm">...</Modal>`}</CodeBlock>
          </SubSection>

          <SubSection title="Framework-Agnostic Design">
            <p className="text-(length:--font-size-body-sm) text-secondary leading-relaxed mb-3">
              UI components don't import React Router. Components that need links accept a <InlineCode>renderLink</InlineCode> prop:
            </p>
            <CodeBlock title="Sidebar with SPA navigation">{`// In AdminLayout.tsx — pass React Router's Link as renderLink
<Sidebar
  groups={sidebarGroups}
  renderLink={(href, props) => <Link to={href} {...props} />}
/>

// The Sidebar component itself is framework-agnostic:
// it works with React Router, Next.js, or plain <a> tags`}</CodeBlock>
          </SubSection>

          <Callout variant="default" icon="🎮">
            Browse all 105+ component demos in the <strong>Playground</strong> (<InlineCode>/playground</InlineCode>). Each component shows live previews with interactive controls.
          </Callout>

          {/* ─── ROUTING ─── */}
          <SectionTitle id="routing">Routing</SectionTitle>

          <SubSection title="Route Organization">
            <p className="text-(length:--font-size-body-sm) text-secondary leading-relaxed mb-3">
              All routes are defined in <InlineCode>src/App.tsx</InlineCode> using React Router v7. Pages are lazy-loaded with <InlineCode>React.lazy()</InlineCode> for automatic code splitting.
            </p>
            <CodeBlock title="App.tsx — route structure">{`// Every page is lazy-loaded → each becomes its own JS chunk
const AdminDashboard = lazy(() => import('./pages/admin/AdminDashboard'))

<Suspense fallback={<PageLoader />}>
  <Routes>
    {/* Standalone pages */}
    <Route path="/" element={<HomePage />} />
    <Route path="/login" element={<LoginPage />} />
    <Route path="/signup" element={<SignupPage />} />
    <Route path="/onboarding" element={<OnboardingPage />} />
    <Route path="/account" element={<AccountPage />} />
    <Route path="/playground" element={<PlaygroundPage />} />

    {/* Nested layouts — Outlet renders child routes */}
    <Route path="/admin" element={<AdminLayout />}>
      <Route index element={<AdminDashboard />} />
      <Route path="users" element={<AdminUsers />} />
      <Route path="board" element={<AdminBoard />} />
      <Route path="calendar" element={<AdminCalendar />} />
    </Route>

    <Route path="/social" element={<SocialLayout />}>
      <Route index element={<SocialFeed />} />
      <Route path="explore" element={<SocialExplore />} />
      <Route path="post/:id" element={<SocialPostDetail />} />
    </Route>

    {/* Catch-all 404 */}
    <Route path="*" element={<NotFoundPage />} />
  </Routes>
</Suspense>`}</CodeBlock>
          </SubSection>

          <SubSection title="Route Constants">
            <p className="text-(length:--font-size-body-sm) text-secondary leading-relaxed mb-3">
              All paths live in <InlineCode>src/lib/routes.ts</InlineCode> as a single source of truth. Never hardcode path strings.
            </p>
            <CodeBlock title="src/lib/routes.ts">{`export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  SIGNUP: '/signup',
  ONBOARDING: '/onboarding',
  ACCOUNT: '/account',
  ADMIN: '/admin',
  ADMIN_BOARD: '/admin/board',
  ADMIN_CALENDAR: '/admin/calendar',
  SOCIAL: '/social',
  PLAYGROUND: '/playground',
  // ... 40+ routes total
} as const

// Page titles for usePageTitle hook
export const PAGE_TITLES: Record<string, string> = {
  [ROUTES.HOME]: 'Startline — React Starter Template',
  [ROUTES.ADMIN]: 'Admin Dashboard — Startline',
  // ...
}`}</CodeBlock>
          </SubSection>

          <SubSection title="Nested Layouts">
            <p className="text-(length:--font-size-body-sm) text-secondary leading-relaxed mb-3">
              Admin and Social use layout components with React Router's <InlineCode>{'<Outlet />'}</InlineCode>. The layout renders shared chrome (sidebar, header, bottom tabs), and child routes render in the content area.
            </p>
            <CodeBlock title="AdminLayout.tsx — nested layout pattern">{`export default function AdminLayout() {
  return (
    <AppShell
      sidebar={
        <Sidebar
          groups={sidebarGroups}
          renderLink={(href, props) => <Link to={href} {...props} />}
        />
      }
      header={<Breadcrumb items={breadcrumbs} />}
    >
      <Outlet />  {/* ← child route renders here */}
    </AppShell>
  )
}`}</CodeBlock>
          </SubSection>

          {/* ─── STATE MANAGEMENT ─── */}
          <SectionTitle id="state-management">State Management</SectionTitle>
          <p className="text-(length:--font-size-body-sm) text-secondary leading-relaxed mb-4">
            Everything is atoms. UI state uses Jotai's <InlineCode>atom()</InlineCode>. Server state uses <InlineCode>atomWithQuery</InlineCode> from jotai-tanstack-query. Both are consumed with the same <InlineCode>useAtom()</InlineCode> hook — one mental model, zero bridging code.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <Card padding="md" className="border-purple/30">
              <Badge color="purple" size="sm" className="mb-2">Jotai atom()</Badge>
              <h4 className="text-(length:--font-size-body-xs) font-bold text-primary mb-2">Client / UI State</h4>
              <ul className="text-(length:--font-size-small) text-secondary space-y-1">
                <li>• Search filters, sort direction</li>
                <li>• Modal open/close</li>
                <li>• Theme preference</li>
                <li>• Sidebar collapsed state</li>
                <li>• Command palette visibility</li>
              </ul>
            </Card>
            <Card padding="md" className="border-success/30">
              <Badge color="success" size="sm" className="mb-2">atomWithQuery / atomWithMutation</Badge>
              <h4 className="text-(length:--font-size-body-xs) font-bold text-primary mb-2">Server State</h4>
              <ul className="text-(length:--font-size-small) text-secondary space-y-1">
                <li>• Fetched API data (users, posts, products)</li>
                <li>• Loading / error states (automatic)</li>
                <li>• Cache management (React Query under the hood)</li>
                <li>• Mutations with optimistic updates</li>
                <li>• Auto-refetch when filter atoms change</li>
              </ul>
            </Card>
          </div>

          <SubSection title="Jotai Store Initialization">
            <p className="text-(length:--font-size-body-sm) text-secondary leading-relaxed mb-3">
              The QueryClient is initialized on Jotai's store in <InlineCode>main.tsx</InlineCode>. No <InlineCode>{'<QueryClientProvider>'}</InlineCode> needed.
            </p>
            <CodeBlock title="main.tsx">{`import { Provider, createStore } from 'jotai'
import { queryClient, queryClientAtom } from '@startline/shared'

const store = createStore()
store.set(queryClientAtom, queryClient)  // ← one-time setup

// All atomWithQuery atoms automatically use this QueryClient
<Provider store={store}>
  <App />
</Provider>`}</CodeBlock>
          </SubSection>

          <SubSection title="Global Atoms">
            <p className="text-(length:--font-size-body-sm) text-secondary leading-relaxed mb-3">
              Defined in <InlineCode>src/shared/store/index.ts</InlineCode>:
            </p>
            <CodeBlock title="shared/store/index.ts">{`// QueryClient — configured with 1-minute staleTime, retry: 1
export const queryClient = new QueryClient({ ... })

// Global UI atoms
export const themeAtom = atom<'light' | 'dark' | 'system'>('light')
export const sidebarCollapsedAtom = atom(false)
export const commandPaletteOpenAtom = atom(false)
export const authUserAtom = atom({ name: 'John Doe', role: 'admin' })`}</CodeBlock>
          </SubSection>

          {/* ─── DATA FETCHING ─── */}
          <SectionTitle id="data-fetching">Data Fetching</SectionTitle>

          <SubSection title="Axios Client">
            <p className="text-(length:--font-size-body-sm) text-secondary leading-relaxed mb-3">
              A single Axios instance in <InlineCode>src/shared/api/client.ts</InlineCode> handles all HTTP requests. It includes an error interceptor that normalizes errors into a consistent <InlineCode>ApiError</InlineCode> class.
            </p>
            <CodeBlock title="shared/api/client.ts">{`export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'https://dummyjson.com',
  timeout: 10000,
})

// Error interceptor — normalizes all errors to ApiError
api.interceptors.response.use(
  (res) => res,
  (error) => {
    throw new ApiError(
      error.response?.status ?? 500,
      error.response?.data?.message ?? 'Something went wrong'
    )
  }
)`}</CodeBlock>
          </SubSection>

          <SubSection title="Swapping the API Backend">
            <p className="text-(length:--font-size-body-sm) text-secondary leading-relaxed mb-3">
              DummyJSON is a placeholder. To connect to your own backend:
            </p>
            <ol className="list-decimal list-inside text-(length:--font-size-body-sm) text-secondary space-y-2 mb-4">
              <li>Set <InlineCode>VITE_API_URL</InlineCode> in <InlineCode>.env</InlineCode> (or change the default in <InlineCode>client.ts</InlineCode>)</li>
              <li>Update the response mapping in each feature's <InlineCode>api/index.ts</InlineCode></li>
              <li>Store, hooks, and components don't change at all</li>
            </ol>
            <Callout variant="success" icon="✅">
              Features currently fetch <strong>real data</strong> from DummyJSON — users, products, carts, posts. No mocks. The data you see in the admin and social demos is live.
            </Callout>
          </SubSection>

          <SubSection title="Query Key Factory">
            <p className="text-(length:--font-size-body-sm) text-secondary leading-relaxed mb-3">
              Centralized in <InlineCode>shared/api/queryKeys.ts</InlineCode>. Every query atom references these for consistent cache invalidation:
            </p>
            <CodeBlock title="shared/api/queryKeys.ts">{`export const queryKeys = {
  members: {
    all: ['members'] as const,
    lists: () => [...queryKeys.members.all, 'list'] as const,
    list: (filters: object) => [...queryKeys.members.lists(), filters] as const,
    detail: (id: number) => [...queryKeys.members.all, 'detail', id] as const,
  },
  products: { /* same pattern */ },
  posts: { /* same pattern */ },
}`}</CodeBlock>
          </SubSection>

          {/* ─── FEATURE ARCHITECTURE ─── */}
          <SectionTitle id="feature-architecture">Feature Architecture</SectionTitle>
          <p className="text-(length:--font-size-body-sm) text-secondary leading-relaxed mb-4">
            Features live in <InlineCode>src/features/</InlineCode>. Each is self-contained with the same internal structure. The project ships with four example features showing different patterns:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <Card padding="md" className="border-brand/30">
              <Badge color="brand" size="sm" className="mb-2">members</Badge>
              <h4 className="text-(length:--font-size-body-xs) font-bold text-primary mb-1">Full CRUD</h4>
              <p className="text-(length:--font-size-small) text-secondary">atomWithQuery + atomWithMutation. Search, pagination, add/edit/delete. The most complete example.</p>
            </Card>
            <Card padding="md" className="border-purple/30">
              <Badge color="purple" size="sm" className="mb-2">notifications</Badge>
              <h4 className="text-(length:--font-size-body-xs) font-bold text-primary mb-1">Client-Only</h4>
              <p className="text-(length:--font-size-small) text-secondary">Pure Jotai atoms. No API calls. Shows client state patterns — add, dismiss, mark as read.</p>
            </Card>
            <Card padding="md" className="border-success/30">
              <Badge color="success" size="sm" className="mb-2">analytics</Badge>
              <h4 className="text-(length:--font-size-body-xs) font-bold text-primary mb-1">Read-Only</h4>
              <p className="text-(length:--font-size-small) text-secondary">atomWithQuery only. Fetches products + carts, derives stats. No mutations needed.</p>
            </Card>
            <Card padding="md" className="border-warning/30">
              <Badge color="warning" size="sm" className="mb-2">social</Badge>
              <h4 className="text-(length:--font-size-body-xs) font-bold text-primary mb-1">Multi-Page</h4>
              <p className="text-(length:--font-size-small) text-secondary">Shared data layer across 5 pages. API, store, hooks, and types used by feed, explore, reels, profile, and post detail.</p>
            </Card>
          </div>

          <SubSection title="Feature Folder Structure">
            <div className="space-y-3 mb-6">
              {[
                { folder: 'types/', desc: 'Feature-specific TypeScript interfaces. Shared types come from @startline/shared.' },
                { folder: 'api/', desc: 'Axios calls. The ONLY folder to change when swapping APIs — hooks and components stay untouched.' },
                { folder: 'store/', desc: 'All atoms: atom() for UI state (filters, modals) + atomWithQuery/atomWithMutation for server state. Query atoms read filter atoms via get() for reactive refetching.' },
                { folder: 'hooks/', desc: 'Thin wrappers around atoms. Components import these — just useAtom/useAtomValue calls.' },
                { folder: 'components/', desc: 'Feature-specific UI. Imports from hooks/ and from @/components/ui.' },
                { folder: 'index.ts', desc: 'Public barrel export. Only expose what pages need. Internal code stays private.' },
              ].map((item) => (
                <div key={item.folder} className="flex gap-3">
                  <code className="text-(length:--font-size-tag) bg-brand-soft text-brand px-2 py-0.5 rounded font-mono flex-shrink-0 mt-0.5">{item.folder}</code>
                  <p className="text-(length:--font-size-body-sm) text-secondary">{item.desc}</p>
                </div>
              ))}
            </div>
          </SubSection>

          <SubSection title="Full Example: Members Feature">
            <CodeBlock title="features/members/store/index.ts">{`// 1. UI state — plain Jotai atom
export const memberFiltersAtom = atom<MemberFilters>({
  search: '',
  limit: 10,
  skip: 0,
})

// 2. Server state — reads filter atoms reactively
export const membersQueryAtom = atomWithQuery((get) => {
  const filters = get(memberFiltersAtom)       // reads UI atom
  const search = get(debouncedSearchAtom)       // reads debounced search

  return {
    queryKey: queryKeys.members.list({ ...filters, search }),
    queryFn: () => fetchMembers({ ...filters, search }),
  }
  // When filter atoms change → new queryKey → automatic refetch
})

// 3. Mutations
export const createMemberAtom = atomWithMutation(() => ({
  mutationFn: (payload: CreateMemberPayload) => createMember(payload),
}))

// 4. Components just read atoms:
const [{ data, isPending }] = useAtom(membersQueryAtom)
const { mutate } = useAtomValue(createMemberAtom)`}</CodeBlock>
          </SubSection>

          <Callout variant="default" icon="📏">
            <strong>Rule of thumb:</strong> if only one feature uses something, keep it in that feature's folder. Move to <InlineCode>@startline/shared</InlineCode> only when a second feature needs it.
          </Callout>

          {/* ─── TESTING ─── */}
          <SectionTitle id="testing">Testing</SectionTitle>
          <p className="text-(length:--font-size-body-sm) text-secondary leading-relaxed mb-4">
            Tests use <strong>Vitest</strong> + <strong>Testing Library</strong>. The test config lives in <InlineCode>vite.config.js</InlineCode>.
          </p>

          <CodeBlock title="Running tests">{`npm test              # Run all tests
npm run test:watch    # Watch mode
npm run test:coverage # With coverage report`}</CodeBlock>

          <SubSection title="Test Organization">
            <p className="text-(length:--font-size-body-sm) text-secondary leading-relaxed mb-3">
              Tests live next to the code they test in <InlineCode>__tests__/</InlineCode> folders:
            </p>
            <CodeBlock>{`src/components/ui/__tests__/
  Button.test.tsx       # Renders variants, handles clicks, disabled state
  Modal.test.tsx        # Open/close, backdrop click, escape key
  DataTable.test.tsx    # Renders rows, sorting, pagination

src/shared/utils/__tests__/
  formatting.test.ts    # formatCurrency, formatDate

src/shared/hooks/__tests__/
  useDebounce.test.ts   # Debounce timing
  usePagination.test.ts # Page calculations`}</CodeBlock>
          </SubSection>

          <SubSection title="Test Patterns">
            <CodeBlock title="Component test example">{`import { render, screen, fireEvent } from '@testing-library/react'
import { Button } from '../Button'

describe('Button', () => {
  it('renders children', () => {
    render(<Button>Click me</Button>)
    expect(screen.getByText('Click me')).toBeInTheDocument()
  })

  it('calls onClick when not disabled', () => {
    const onClick = vi.fn()
    render(<Button onClick={onClick}>Click</Button>)
    fireEvent.click(screen.getByText('Click'))
    expect(onClick).toHaveBeenCalledOnce()
  })

  it('does not fire when disabled', () => {
    const onClick = vi.fn()
    render(<Button disabled onClick={onClick}>Click</Button>)
    fireEvent.click(screen.getByText('Click'))
    expect(onClick).not.toHaveBeenCalled()
  })
})`}</CodeBlock>
          </SubSection>

          {/* ─── INFRASTRUCTURE ─── */}
          <SectionTitle id="infrastructure">Infrastructure</SectionTitle>
          <p className="text-(length:--font-size-body-sm) text-secondary leading-relaxed mb-4">
            Global utilities that run on every page, set up in <InlineCode>App.tsx</InlineCode>:
          </p>

          <div className="space-y-3 mb-6">
            {[
              { name: 'ErrorBoundary', desc: 'Wraps the entire app. Catches React runtime errors and shows a styled fallback with a reload button instead of a blank screen.' },
              { name: 'ToastProvider', desc: 'Global toast notification system. Any component can show toasts via the useToast() hook.' },
              { name: 'ScrollToTop', desc: 'Scrolls to (0, 0) on every route change. Prevents pages from opening mid-scroll.' },
              { name: 'PageLoader', desc: 'Full-screen spinner shown during lazy-load Suspense transitions.' },
              { name: 'GlobalCommandPalette', desc: 'Cmd+K command palette for navigating between all routes. Reads routes from ROUTES constant.' },
              { name: 'SiteHeader', desc: 'Sticky navigation header with dropdown menus. Only visible on design system pages (/playground, /showcase, /architecture, /getting-started).' },
              { name: 'ThemeSwitcher', desc: 'Floating theme selector (bottom-right). Shows all 10 themes. Persists choice in localStorage.' },
              { name: 'SupportButton', desc: 'Floating donation button (bottom-left). Opens a modal with crypto wallet addresses and copy-to-clipboard.' },
            ].map((item) => (
              <div key={item.name} className="flex gap-3">
                <code className="text-(length:--font-size-tag) bg-brand-soft text-brand px-2 py-0.5 rounded font-mono flex-shrink-0 mt-0.5">{item.name}</code>
                <p className="text-(length:--font-size-body-sm) text-secondary">{item.desc}</p>
              </div>
            ))}
          </div>

          <SubSection title="App-Level Hooks">
            <div className="space-y-3 mb-6">
              {[
                { name: 'usePageTitle', desc: 'Sets document.title based on the current route using PAGE_TITLES from routes.ts.' },
                { name: 'useScrolled', desc: 'Returns true when the page is scrolled past a threshold. Used by navbars for compact mode.' },
                { name: 'useScrollReveal', desc: 'IntersectionObserver-based scroll animation trigger. Adds a CSS class when elements enter the viewport.' },
                { name: 'useMediaQuery', desc: 'Returns true/false for responsive breakpoint checks (e.g., isMobile, isTablet).' },
                { name: 'useGlobalShortcuts', desc: 'Registers global keyboard shortcuts (Cmd+K for command palette, etc.).' },
                { name: 'useApiErrorHandler', desc: 'Global error handler for API responses. Shows toast notifications for failed requests.' },
              ].map((item) => (
                <div key={item.name} className="flex gap-3">
                  <code className="text-(length:--font-size-tag) bg-purple-soft text-purple px-2 py-0.5 rounded font-mono flex-shrink-0 mt-0.5">{item.name}</code>
                  <p className="text-(length:--font-size-body-sm) text-secondary">{item.desc}</p>
                </div>
              ))}
            </div>
          </SubSection>

          <SubSection title="Path Aliases">
            <p className="text-(length:--font-size-body-sm) text-secondary leading-relaxed mb-3">
              Configured in <InlineCode>vite.config.js</InlineCode>:
            </p>
            <CodeBlock>{`// @ → src/
import { Button } from '@/components/ui'
import { useScrollReveal } from '@/hooks'

// @startline/shared → src/shared/
import { formatCurrency, queryKeys, useDebounce } from '@startline/shared'`}</CodeBlock>
          </SubSection>

          <SubSection title="Environment Variables">
            <CodeBlock title=".env.example">{`# API base URL — defaults to DummyJSON if not set
VITE_API_URL=https://dummyjson.com`}</CodeBlock>
            <p className="text-(length:--font-size-body-sm) text-secondary leading-relaxed">
              Access via <InlineCode>import.meta.env.VITE_API_URL</InlineCode>. All env vars must be prefixed with <InlineCode>VITE_</InlineCode> to be exposed to the client.
            </p>
          </SubSection>

          {/* ─── ADDING A FEATURE ─── */}
          <SectionTitle id="adding-a-feature">Adding a Feature</SectionTitle>
          <p className="text-(length:--font-size-body-sm) text-secondary leading-relaxed mb-4">
            Step-by-step guide to adding a new feature (e.g., "projects"):
          </p>

          <CodeBlock>{`# 1. Create the folder structure
mkdir -p src/features/projects/{api,components,hooks,store,types}

# 2. Define types (types/index.ts)
export interface Project {
  id: number
  name: string
  status: 'active' | 'archived'
}

# 3. API layer (api/index.ts) — Axios calls
import { api } from '@startline/shared'

export async function fetchProjects(params: { limit: number }) {
  const { data } = await api.get('/products', { params })
  return data
}

# 4. Store (store/index.ts) — UI atoms + query atoms
import { atom } from 'jotai'
import { atomWithQuery } from 'jotai-tanstack-query'

export const projectFiltersAtom = atom({ search: '' })

export const projectsQueryAtom = atomWithQuery((get) => {
  const filters = get(projectFiltersAtom)
  return {
    queryKey: queryKeys.projects.list(filters),
    queryFn: () => fetchProjects({ limit: 20 }),
  }
})

# 5. Hooks (hooks/index.ts) — thin wrappers
export function useProjects() {
  const [{ data, isPending }] = useAtom(projectsQueryAtom)
  return { data, isLoading: isPending }
}

# 6. Add query keys (shared/api/queryKeys.ts)
projects: {
  all: ['projects'] as const,
  list: (filters: object) => ['projects', 'list', filters] as const,
}

# 7. Add a route (lib/routes.ts + App.tsx)
PROJECTS: '/projects'

# 8. Build components, export public API from index.ts`}</CodeBlock>

          <Divider className="mt-16 mb-8" />

          <p className="text-(length:--font-size-small) text-muted text-center">
            Startline Architecture Guide — built to teach, ready for production.
          </p>
        </main>
      </div>
    </div>
  )
}
