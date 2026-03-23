# Startline

Production-ready React starter template with 100+ UI components, design token system, feature-driven architecture, and full app templates. Built with React 19, TypeScript, Tailwind CSS v4, Jotai, and Vite.

## What's Included

- **100+ UI Components** — Buttons, forms, tables, modals, charts, skeletons, and more. Every component is typed, tested, and uses design tokens.
- **Design Token System** — Colors, typography, spacing, radius, shadows, z-index, and motion. Change one CSS file, the entire UI updates.
- **10 Themes** — 7 light + 3 dark themes with instant switching and localStorage persistence. Build your own with the visual customizer.
- **Feature Architecture** — Jotai for client state, jotai-tanstack-query for server state, Axios for HTTP. Each feature is self-contained.
- **Admin Dashboard** — 12 pages: dashboard, analytics with charts, user management, CMS, kanban board, calendar, billing, team, settings, audit log.
- **Social Platform** — 9 pages: Instagram-like feed, explore grid, reels, DMs, notifications, profiles, post creation, settings.
- **Auth Pages** — Login, signup, forgot password with social auth buttons and two-state reset flow.
- **Onboarding Wizard** — 4-step setup flow with profile, preferences, and completion summary.
- **Account Settings** — Profile, security, notifications, and appearance preferences.
- **4 Landing Pages** — Community, SaaS, Agency, and AI Platform templates.
- **Component Playground** — 105+ interactive demos with live controls.
- **Design Token Customizer** — Visual editor that exports complete `index.css` and `themes.css` files.
- **203 Tests** — Vitest + Testing Library across 50 test files.
- **Full Documentation** — Architecture guide, getting started page, and setup instructions built into the app.

## Quick Start

```bash
# Clone and install
git clone https://github.com/Relja92/React-Startline-Template.git my-project
cd my-project
npm install

# Set up environment
cp .env.example .env

# Start dev server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Type-check and build for production |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Run TypeScript compiler checks |
| `npm run format` | Format all files with Prettier |
| `npm run format:check` | Check formatting without writing |
| `npm test` | Run tests in watch mode |
| `npm run test:run` | Run tests once |
| `npm run test:coverage` | Run tests with coverage report |

## Tech Stack

| Category | Technology |
|----------|------------|
| Framework | React 19 + TypeScript |
| Build | Vite 8 |
| Styling | Tailwind CSS v4 |
| Routing | React Router v7 |
| Client State | Jotai |
| Server State | jotai-tanstack-query (React Query under the hood) |
| HTTP | Axios |
| Testing | Vitest + Testing Library |
| Linting | ESLint + Prettier |

## Project Structure

```
src/
├── index.css                     # Design tokens (@theme block)
├── themes.css                    # 10 theme overrides ([data-theme])
├── main.tsx                      # Entry: Jotai Provider + QueryClient setup
├── App.tsx                       # Router + global wrappers
│
├── components/
│   ├── ui/                       # 100+ design system components
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── Modal.tsx
│   │   ├── DataTable.tsx
│   │   ├── Charts.tsx            # LineChart, BarChart, DonutChart
│   │   ├── AppShell.tsx          # Dashboard layout shell
│   │   ├── Sidebar.tsx           # Framework-agnostic sidebar
│   │   └── index.ts              # Barrel export — import from here
│   ├── SiteHeader.tsx            # Global navigation header
│   ├── ErrorBoundary.tsx         # Runtime error fallback
│   ├── GlobalCommandPalette.tsx  # Cmd+K navigation palette
│   ├── ScrollToTop.tsx           # Scroll reset on route change
│   └── PageLoader.tsx            # Suspense loading spinner
│
├── shared/                       # @startline/shared — cross-feature code
│   ├── api/
│   │   ├── client.ts             # Axios instance (configurable base URL)
│   │   └── queryKeys.ts          # Centralized cache key factory
│   ├── hooks/                    # useDebounce, usePagination
│   ├── store/                    # Global atoms (theme, auth, sidebar)
│   ├── types/                    # Shared TypeScript interfaces
│   ├── utils/                    # formatCurrency, formatDate, generateId
│   └── index.ts                  # Barrel export
│
├── features/                     # Self-contained feature modules
│   ├── members/                  # CRUD example (query + mutation)
│   ├── notifications/            # Client-only state (pure Jotai)
│   ├── analytics/                # Read-only data (query only)
│   └── social/                   # Social platform data layer
│
├── pages/
│   ├── auth/                     # Login, Signup, Forgot Password
│   ├── admin/                    # Admin dashboard (12 pages + layout)
│   ├── social/                   # Social platform (9 pages + layout)
│   ├── OnboardingPage.tsx        # 4-step setup wizard
│   ├── AccountPage.tsx           # Account settings (profile, security, prefs)
│   ├── Landing*.tsx              # 4 landing page templates
│   ├── PlaygroundPage.tsx        # Component playground
│   ├── DesignTokensPage.tsx      # Token customizer
│   ├── ArchitecturePage.tsx      # Architecture guide
│   ├── GettingStartedPage.tsx    # Setup documentation
│   └── NotFoundPage.tsx          # 404 page
│
├── hooks/                        # App-level hooks
│   ├── useScrollReveal.ts        # IntersectionObserver animations
│   ├── useScrolled.ts            # Navbar scroll detection
│   ├── useMediaQuery.ts          # Responsive breakpoints
│   ├── usePageTitle.ts           # Document title per route
│   ├── useApiErrorHandler.ts     # Global error toast handler
│   └── useGlobalShortcuts.ts     # Keyboard shortcuts
│
├── lib/
│   ├── cn.ts                     # clsx + tailwind-merge utility
│   ├── routes.ts                 # Route constants + page titles
│   └── themes.ts                 # Theme definitions for ThemeSwitcher
│
└── playground/                   # Component demo registry
    └── registry.tsx              # 105+ component entries
```

## Design Tokens

Every visual decision lives in `src/index.css` inside a Tailwind v4 `@theme` block. Components reference tokens through Tailwind's CSS variable syntax:

```tsx
// Font size
<h1 className="text-(length:--font-size-hero)">

// Structural spacing
<div className="p-(--space-card-padding)">
<input className="px-(--space-input-x) py-(--space-input-y)">

// Radius, shadow, motion
<div className="rounded-(--radius-card) shadow-(--shadow-lg) duration-(--duration-moderate)">

// Colors resolve automatically from --color-* tokens
<p className="text-brand bg-brand-soft border-border">
```

### Token Categories

| Category | Examples | Count |
|----------|----------|-------|
| Colors | `--color-brand`, `--color-primary`, `--color-bg`, `--color-error` | 25 |
| Typography | `--font-size-hero` down to `--font-size-nano` | 22 |
| Spacing | `--space-2` to `--space-12`, `--space-card-padding`, `--space-section-y` | 18 |
| Sizing | `--size-container`, `--size-navbar`, `--size-icon-*`, `--size-avatar-*` | 15 |
| Radius | `--radius-sm` to `--radius-full` | 12 |
| Shadows | `--shadow-xs` to `--shadow-2xl`, `--shadow-btn`, `--shadow-card-hover` | 12 |
| Z-Index | `--z-dropdown`, `--z-sticky`, `--z-modal`, `--z-toast` | 7 |
| Motion | `--duration-fast` to `--duration-slow`, `--ease-spring` | 8 |
| Opacity | `--opacity-disabled`, `--opacity-hover`, `--opacity-muted` | 4 |

### What's Tokenized vs. Tailwind Defaults

Only values that represent **brand decisions** are tokenized. Everything else uses Tailwind defaults:

- **Tokenized**: colors, font sizes, structural spacing, container widths, radius, shadows, z-index, motion
- **Tailwind defaults**: font weights (`font-bold`), line heights (`leading-relaxed`), letter spacing (`tracking-tight`), micro spacing (`gap-4`, `mb-2`), flex/grid utilities

### Color Naming

Colors are named by **purpose**, not hue. This lets you re-brand without renaming classes:

```css
--color-brand         /* Accent color — blue, purple, green, your choice */
--color-brand-hover   /* Darker brand for hover states */
--color-brand-soft    /* Light tint for backgrounds */
--color-primary       /* Main text color */
--color-secondary     /* Supporting text */
--color-muted         /* De-emphasized text */
--color-bg            /* Page background */
--color-bg-alt        /* Alternating section background */
```

## Themes

10 themes ship out of the box. Each theme only overrides color tokens — spacing, typography, radius, and shadows stay consistent across all themes.

| Theme | Type | Accent | Best For |
|-------|------|--------|----------|
| Ocean Blue | Light | `#00AEEF` | Default — clean, professional |
| Emerald | Light | `#10b981` | Health, finance, sustainability |
| Violet | Light | `#8b5cf6` | Creative tools, design, premium |
| Rose | Light | `#f43f5e` | Social platforms, lifestyle |
| Amber | Light | `#f59e0b` | Marketplaces, food, hospitality |
| Slate | Light | `#475569` | Enterprise, professional tools |
| Teal | Light | `#14b8a6` | Analytics, dashboards, data |
| Midnight | Dark | `#60a5fa` | Reduced eye strain, modern |
| Noir | Dark | `#a78bfa` | OLED-friendly, high contrast |
| Sunset | Dark | `#fb923c` | Creative, entertainment, gaming |

### How Theming Works

1. `ThemeSwitcher` (floating button, bottom-right) sets `data-theme` on `<html>`
2. CSS cascade applies the matching `[data-theme]` overrides from `themes.css`
3. Selected theme persists in `localStorage`
4. All components update automatically — no prop changes needed

### Creating a Custom Theme

```css
/* 1. Add to themes.css */
[data-theme="your-brand"] {
  --color-brand: #e11d48;
  --color-brand-hover: #be123c;
  --color-brand-soft: rgba(225, 29, 72, 0.12);
  --color-brand-ring: rgba(225, 29, 72, 0.18);
  /* Override any other color tokens */
}
```

```ts
// 2. Register in src/lib/themes.ts
{ id: 'your-brand', name: 'Your Brand', color: '#e11d48', ... }
```

Or use the **Design Token Customizer** at `/showcase` to visually build and export themes.

## Feature Architecture

Features are self-contained modules in `src/features/`. The project ships with 4 example features showing different patterns:

| Feature | Pattern | What It Shows |
|---------|---------|---------------|
| `members` | Full CRUD | `atomWithQuery` + `atomWithMutation`, search, pagination |
| `notifications` | Client-only | Pure Jotai atoms, no API calls |
| `analytics` | Read-only | `atomWithQuery` only, derived stats |
| `social` | Multi-page | Shared data layer across 5 pages |

### Feature Folder Structure

```
features/members/
├── api/          # Axios calls — only thing to change when swapping APIs
├── store/        # atom() for UI state + atomWithQuery for server state
├── hooks/        # Thin wrappers — just useAtom/useAtomValue calls
├── components/   # Feature-specific UI
├── types/        # TypeScript interfaces
└── index.ts      # Public barrel export
```

### State Management

Everything is atoms. Client state uses `atom()`. Server state uses `atomWithQuery()`. Both consumed with `useAtom()` — one mental model.

```tsx
// Client state — plain Jotai
export const filtersAtom = atom({ search: '', limit: 10 })

// Server state — reactive to filter atoms
export const dataQueryAtom = atomWithQuery((get) => ({
  queryKey: ['items', get(filtersAtom)],
  queryFn: () => fetchItems(get(filtersAtom)),
  // When filtersAtom changes → new queryKey → automatic refetch
}))

// Mutations
export const createItemAtom = atomWithMutation(() => ({
  mutationFn: (payload) => createItem(payload),
}))

// Components just read atoms
const [{ data, isPending }] = useAtom(dataQueryAtom)
```

No `<QueryClientProvider>` needed — the QueryClient is initialized on Jotai's store in `main.tsx`.

## Components

100+ components in `src/components/ui/`, all exported from a single barrel file:

```tsx
import { Button, Card, Modal, Badge, DataTable, LineChart } from '@/components/ui'
```

| Category | Components |
|----------|-----------|
| **Primitives** | Button, Input, Select, Textarea, Toggle, Checkbox, Radio, NumberInput, PinInput, SearchInput, FileUpload |
| **Data Display** | Card, Badge, Avatar, AvatarGroup, Tag, Code, CodeBlock, DataTable, Stat, StatCard, AnimatedCounter, Progress, Skeleton (9 variants) |
| **Charts** | LineChart, BarChart, DonutChart |
| **Feedback** | Alert, Toast, ToastProvider, Callout, Spinner, Banner, CookieBanner, EmptyState |
| **Overlay** | Modal, Drawer, DropdownMenu, CommandPalette, Tooltip, Popover |
| **Layout** | Container, Grid, Divider, AppShell, Sidebar, Breadcrumb, Accordion, Tabs, SectionWrapper, SectionHeader |
| **Templates** | PricingCard, TestimonialCard, FeatureCard, SocialProof, ComparisonTable, Footer, FormField, Timeline, Marquee |

UI components are **framework-agnostic** — they don't import React Router. Components that need links accept a `renderLink` prop:

```tsx
<Sidebar
  groups={sidebarGroups}
  renderLink={(href, props) => <Link to={href} {...props} />}
/>
```

## Pages & Routes

### Standalone Pages

| Route | Page |
|-------|------|
| `/` | Home — product showcase |
| `/login` | Login with social auth |
| `/signup` | Registration with terms |
| `/forgot-password` | Password reset flow |
| `/onboarding` | 4-step setup wizard |
| `/account` | Account settings (profile, security, prefs) |
| `/landing` | Community landing page |
| `/landing-saas` | SaaS landing template |
| `/landing-agency` | Agency landing template |
| `/landing-ai` | AI platform landing template |
| `/playground` | Component playground (105+ demos) |
| `/showcase` | Design token customizer |
| `/architecture` | Architecture documentation |
| `/getting-started` | Setup guide |

### Admin Dashboard (`/admin`)

Nested layout with sidebar + breadcrumbs. 12 sub-pages:

Dashboard, Analytics (charts), Users, User Detail, Content, Content Editor, Board (drag-and-drop kanban), Calendar (monthly with events), Billing, Team, Settings, Audit Log

### Social Platform (`/social`)

Nested layout with sidebar + mobile bottom tabs. 9 sub-pages:

Feed (with stories), Explore, Post Detail, Reels, Messages, Notifications, Create Post, Profile, Settings

All pages are **lazy-loaded** with `React.lazy()` for automatic code splitting.

## Connecting Your API

The demo uses [DummyJSON](https://dummyjson.com) — a free REST API with real data. To connect your own backend:

1. **Set the base URL** in `.env`:
   ```
   VITE_API_URL=https://your-api.com
   ```

2. **Update response mappings** in each feature's `api/index.ts` — adjust field names to match your API

3. **Store, hooks, and components don't change** — that's the benefit of the layered architecture

## Path Aliases

| Alias | Maps To |
|-------|---------|
| `@/` | `src/` |
| `@startline/shared` | `src/shared/` |

Configured in both `vite.config.js` and `tsconfig.json`.

## Environment Variables

```bash
cp .env.example .env
```

| Variable | Default | Description |
|----------|---------|-------------|
| `VITE_API_URL` | `https://dummyjson.com` | API base URL |
| `VITE_APP_NAME` | `Startline` | App name for branding |

All client-side env vars must be prefixed with `VITE_`.

## Testing

```bash
npm test              # Watch mode
npm run test:run      # Single run
npm run test:coverage # With coverage
```

203 tests across 50 files covering UI components, hooks, utilities, and feature integrations. Tests live next to their source code in `__tests__/` folders.

## Adding a Feature

```bash
mkdir -p src/features/projects/{api,components,hooks,store,types}
```

1. **Types** (`types/index.ts`) — Define your interfaces
2. **API** (`api/index.ts`) — Axios calls to your backend
3. **Store** (`store/index.ts`) — `atom()` for UI state, `atomWithQuery()` for server state
4. **Hooks** (`hooks/index.ts`) — Thin wrappers around atoms for components
5. **Components** (`components/`) — Feature UI importing from hooks and `@/components/ui`
6. **Barrel** (`index.ts`) — Export only the public API
7. **Route** — Add to `src/lib/routes.ts` and `src/App.tsx`

## Clean Slate

To strip the demo content and start with just the design system:

1. Delete `src/pages/admin/`, `src/pages/social/`, `src/pages/auth/`, and `src/pages/Landing*.tsx`
2. Delete `src/pages/OnboardingPage.tsx`, `src/pages/AccountPage.tsx`
3. Delete `src/features/members/`, `notifications/`, `analytics/`, `social/`
4. Clean up routes in `App.tsx` and `lib/routes.ts`
5. **Keep**: `components/ui/`, `shared/`, `hooks/`, `lib/`, `index.css`, `themes.css`

See the full step-by-step guide at `/getting-started` in the app.

## Infrastructure

Global utilities configured in `App.tsx`:

| Component | Purpose |
|-----------|---------|
| `ErrorBoundary` | Catches runtime errors, shows styled fallback |
| `ToastProvider` | Global toast notifications via `useToast()` |
| `ScrollToTop` | Resets scroll position on route change |
| `PageLoader` | Full-screen spinner during lazy load |
| `GlobalCommandPalette` | Cmd+K to navigate between all routes |
| `SiteHeader` | Dropdown navigation on documentation pages |
| `ThemeSwitcher` | Floating theme selector, bottom-right corner |

## Support the Project

If Startline saved you time, consider buying me a coffee. Donations are completely optional — the project is and will always be free.

| Network | Address |
|---------|---------|
| **Solana** | `ECCmyhQFJJLgeuaTVFEaQyFped3BaKpTsAkUQmrbsy6N` |
| **Ethereum** | `0xd280694E21A51359a1255caB9f14c579D78C24B9` |
| **Bitcoin** | `bc1q6umhdvl5a44pn8yjlk5wggk940t4hfevxnu0c3` |
| **Base** | `0xd280694E21A51359a1255caB9f14c579D78C24B9` |
| **Sui** | `0x558073b2964e71515d165601b3ccd50524b5bb528749dfc430aa2358ca0c0ae9` |
| **Polygon** | `0xd280694E21A51359a1255caB9f14c579D78C24B9` |

## License

MIT — free to use for personal and commercial projects.
