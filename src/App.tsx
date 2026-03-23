import { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { ToastProvider, ThemeSwitcher } from './components/ui'
import { ErrorBoundary } from './components/ErrorBoundary'
import { ScrollToTop } from './components/ScrollToTop'
import { PageLoader } from './components/PageLoader'
import { GlobalCommandPalette } from './components/GlobalCommandPalette'
import { SiteHeader } from './components/SiteHeader'
import { SupportButton } from './components/SupportButton'
import { AppShell as AppHooks } from './AppShell'
import { ROUTES } from './lib/routes'

const HomePage = lazy(() => import('./pages/HomePage'))
const Landing = lazy(() => import('./pages/Landing'))
const LandingSaas = lazy(() => import('./pages/LandingSaas'))
const LandingAgency = lazy(() => import('./pages/LandingAgency'))
const LandingAI = lazy(() => import('./pages/LandingAI'))
const DesignTokensPage = lazy(() => import('./pages/DesignTokensPage'))
const ArchitecturePage = lazy(() => import('./pages/ArchitecturePage'))
const PlaygroundPage = lazy(() => import('./pages/PlaygroundPage'))
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'))
const GettingStartedPage = lazy(() => import('./pages/GettingStartedPage'))
const LoginPage = lazy(() => import('./pages/auth/LoginPage'))
const SignupPage = lazy(() => import('./pages/auth/SignupPage'))
const ForgotPasswordPage = lazy(() => import('./pages/auth/ForgotPasswordPage'))
const OnboardingPage = lazy(() => import('./pages/OnboardingPage'))
const AccountPage = lazy(() => import('./pages/AccountPage'))

const AdminLayout = lazy(() => import('./pages/admin/AdminLayout'))
const AdminDashboard = lazy(() => import('./pages/admin/AdminDashboard'))
const AdminAnalytics = lazy(() => import('./pages/admin/AdminAnalytics'))
const AdminUsers = lazy(() => import('./pages/admin/AdminUsers'))
const AdminUserDetail = lazy(() => import('./pages/admin/AdminUserDetail'))
const AdminContent = lazy(() => import('./pages/admin/AdminContent'))
const AdminContentEditor = lazy(() => import('./pages/admin/AdminContentEditor'))
const AdminBilling = lazy(() => import('./pages/admin/AdminBilling'))
const AdminSettings = lazy(() => import('./pages/admin/AdminSettings'))
const AdminTeam = lazy(() => import('./pages/admin/AdminTeam'))
const AdminAudit = lazy(() => import('./pages/admin/AdminAudit'))
const AdminBoard = lazy(() => import('./pages/admin/AdminBoard'))
const AdminCalendar = lazy(() => import('./pages/admin/AdminCalendar'))

// Social
const SocialLayout = lazy(() => import('./pages/social/SocialLayout'))
const SocialFeed = lazy(() => import('./pages/social/SocialFeed'))
const SocialExplore = lazy(() => import('./pages/social/SocialExplore'))
const SocialPostDetail = lazy(() => import('./pages/social/SocialPostDetail'))
const SocialProfile = lazy(() => import('./pages/social/SocialProfile'))
const SocialReels = lazy(() => import('./pages/social/SocialReels'))
const SocialMessages = lazy(() => import('./pages/social/SocialMessages'))
const SocialNotifications = lazy(() => import('./pages/social/SocialNotifications'))
const SocialCreate = lazy(() => import('./pages/social/SocialCreate'))
const SocialSettings = lazy(() => import('./pages/social/SocialSettings'))

function App() {
  return (
    <ErrorBoundary>
      <ToastProvider>
        <BrowserRouter>
          <ScrollToTop />
          <AppHooks />
          <GlobalCommandPalette />
          <SiteHeader />

          <Suspense fallback={<PageLoader />}>
            <Routes>
              <Route path={ROUTES.HOME} element={<HomePage />} />

              <Route path={ROUTES.LANDING} element={<Landing />} />
              <Route path={ROUTES.LANDING_SAAS} element={<LandingSaas />} />
              <Route path={ROUTES.LANDING_AGENCY} element={<LandingAgency />} />
              <Route path={ROUTES.LANDING_AI} element={<LandingAI />} />

              <Route path={ROUTES.LOGIN} element={<LoginPage />} />
              <Route path={ROUTES.SIGNUP} element={<SignupPage />} />
              <Route path={ROUTES.FORGOT_PASSWORD} element={<ForgotPasswordPage />} />
              <Route path={ROUTES.ONBOARDING} element={<OnboardingPage />} />
              <Route path={ROUTES.ACCOUNT} element={<AccountPage />} />

              <Route path={ROUTES.SHOWCASE} element={<DesignTokensPage />} />
              <Route path={ROUTES.ARCHITECTURE} element={<ArchitecturePage />} />
              <Route path="/getting-started" element={<GettingStartedPage />} />
              <Route path={ROUTES.PLAYGROUND} element={<PlaygroundPage />} />

              <Route path={ROUTES.ADMIN} element={<AdminLayout />}>
                <Route index element={<AdminDashboard />} />
                <Route path="analytics" element={<AdminAnalytics />} />
                <Route path="users" element={<AdminUsers />} />
                <Route path="users/:id" element={<AdminUserDetail />} />
                <Route path="content" element={<AdminContent />} />
                <Route path="content/new" element={<AdminContentEditor />} />
                <Route path="billing" element={<AdminBilling />} />
                <Route path="settings" element={<AdminSettings />} />
                <Route path="team" element={<AdminTeam />} />
                <Route path="audit" element={<AdminAudit />} />
                <Route path="board" element={<AdminBoard />} />
                <Route path="calendar" element={<AdminCalendar />} />
              </Route>

              {/* Social */}
              <Route path={ROUTES.SOCIAL} element={<SocialLayout />}>
                <Route index element={<SocialFeed />} />
                <Route path="explore" element={<SocialExplore />} />
                <Route path="post/:id" element={<SocialPostDetail />} />
                <Route path="reels" element={<SocialReels />} />
                <Route path="messages" element={<SocialMessages />} />
                <Route path="notifications" element={<SocialNotifications />} />
                <Route path="create" element={<SocialCreate />} />
                <Route path="profile" element={<SocialProfile />} />
                <Route path="settings" element={<SocialSettings />} />
              </Route>

              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Suspense>

          <ThemeSwitcher />
          <SupportButton />
        </BrowserRouter>
      </ToastProvider>
    </ErrorBoundary>
  )
}

export default App
