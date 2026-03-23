import { useState } from 'react'
import {
  Container,
  Card,
  Button,
  Input,
  Textarea,
  Avatar,
  Tabs,
  Toggle,
  Divider,
  Badge,
  Select,
  FileUpload,
} from '@/components/ui'
import { useToast } from '@/components/ui'

/* ─── Profile Tab ─── */

function ProfileTab({ toast }: { toast: (msg: string, v?: 'success' | 'error' | 'warning' | 'info') => void }) {
  const [profile, setProfile] = useState({
    fullName: 'Marko Reljic',
    username: 'markoreljic',
    email: 'marko@example.com',
    bio: 'Product designer and frontend engineer building delightful interfaces.',
    website: 'https://markoreljic.com',
  })

  const update = (field: string, value: string) =>
    setProfile((prev) => ({ ...prev, [field]: value }))

  return (
    <div className="space-y-(--space-8)">
      {/* Avatar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-(--space-6)">
        <Avatar name={profile.fullName} size="xl" color="brand" />
        <div className="flex-1">
          <h3 className="text-(length:--font-size-body) font-semibold text-primary mb-(--space-1)">
            Profile photo
          </h3>
          <p className="text-(length:--font-size-body-xs) text-muted mb-(--space-3)">
            PNG or JPG, max 2MB. Recommended 400x400px.
          </p>
          <FileUpload
            accept="image/*"
            maxSize={2 * 1024 * 1024}
            onFiles={() => toast('Avatar uploaded', 'success')}
            label="Drop image here or click to browse"
            hint="PNG, JPG up to 2MB"
            className="max-w-sm"
          />
        </div>
      </div>

      <Divider />

      {/* Form fields */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-(--space-5)">
        <Input
          label="Full name"
          value={profile.fullName}
          onChange={(e) => update('fullName', (e.target as HTMLInputElement).value)}
          placeholder="Your full name"
        />
        <Input
          label="Username"
          value={profile.username}
          onChange={(e) => update('username', (e.target as HTMLInputElement).value)}
          placeholder="your-username"
        />
      </div>

      <div className="flex flex-col gap-(--space-1-5)">
        <label className="text-(length:--font-size-caption) font-medium text-primary">
          Email
        </label>
        <div className="flex items-center gap-(--space-3)">
          <Input
            value={profile.email}
            disabled
            wrapperClassName="flex-1"
          />
          <Badge color="success" size="sm">Verified</Badge>
        </div>
      </div>

      <Textarea
        label="Bio"
        value={profile.bio}
        onChange={(e) => update('bio', e.target.value)}
        placeholder="Tell us about yourself..."
        maxLength={280}
        showCount
        autoResize
        rows={3}
      />

      <Input
        label="Website URL"
        value={profile.website}
        onChange={(e) => update('website', (e.target as HTMLInputElement).value)}
        placeholder="https://yoursite.com"
      />

      <div className="flex justify-end pt-(--space-2)">
        <Button
          variant="primary"
          size="md"
          onClick={() => toast('Profile saved successfully', 'success')}
        >
          Save changes
        </Button>
      </div>
    </div>
  )
}

/* ─── Security Tab ─── */

function SecurityTab({ toast }: { toast: (msg: string, v?: 'success' | 'error' | 'warning' | 'info') => void }) {
  const [passwords, setPasswords] = useState({
    current: '',
    newPass: '',
    confirm: '',
  })
  const [twoFactor, setTwoFactor] = useState(false)

  const sessions = [
    { device: 'MacBook Pro - Chrome', location: 'San Francisco, US', time: 'Active now', current: true },
    { device: 'iPhone 15 - Safari', location: 'San Francisco, US', time: '2 hours ago', current: false },
    { device: 'Windows PC - Firefox', location: 'New York, US', time: '3 days ago', current: false },
  ]

  return (
    <div className="space-y-(--space-8)">
      {/* Change password */}
      <div>
        <h3 className="text-(length:--font-size-body) font-semibold text-primary mb-(--space-1)">
          Change password
        </h3>
        <p className="text-(length:--font-size-body-xs) text-muted mb-(--space-5)">
          Update your password to keep your account secure.
        </p>
        <div className="space-y-(--space-4) max-w-md">
          <Input
            label="Current password"
            type="password"
            value={passwords.current}
            onChange={(e) => setPasswords((p) => ({ ...p, current: (e.target as HTMLInputElement).value }))}
            placeholder="Enter current password"
          />
          <Input
            label="New password"
            type="password"
            value={passwords.newPass}
            onChange={(e) => setPasswords((p) => ({ ...p, newPass: (e.target as HTMLInputElement).value }))}
            placeholder="Enter new password"
          />
          <Input
            label="Confirm new password"
            type="password"
            value={passwords.confirm}
            onChange={(e) => setPasswords((p) => ({ ...p, confirm: (e.target as HTMLInputElement).value }))}
            placeholder="Re-enter new password"
          />
          <Button
            variant="primary"
            size="md"
            onClick={() => {
              if (passwords.newPass !== passwords.confirm) {
                toast('Passwords do not match', 'error')
                return
              }
              toast('Password updated successfully', 'success')
              setPasswords({ current: '', newPass: '', confirm: '' })
            }}
          >
            Update password
          </Button>
        </div>
      </div>

      <Divider />

      {/* Two-factor */}
      <div>
        <h3 className="text-(length:--font-size-body) font-semibold text-primary mb-(--space-1)">
          Two-factor authentication
        </h3>
        <p className="text-(length:--font-size-body-xs) text-muted mb-(--space-4)">
          Add an extra layer of security by requiring a verification code in addition to your password.
        </p>
        <Toggle
          checked={twoFactor}
          onChange={(v) => {
            setTwoFactor(v)
            toast(v ? '2FA enabled' : '2FA disabled', v ? 'success' : 'info')
          }}
          label="Enable two-factor authentication"
        />
      </div>

      <Divider />

      {/* Active sessions */}
      <div>
        <h3 className="text-(length:--font-size-body) font-semibold text-primary mb-(--space-1)">
          Active sessions
        </h3>
        <p className="text-(length:--font-size-body-xs) text-muted mb-(--space-4)">
          Manage the devices where you are currently logged in.
        </p>
        <div className="space-y-(--space-3)">
          {sessions.map((s) => (
            <Card key={s.device} padding="sm" className="flex flex-col sm:flex-row sm:items-center justify-between gap-(--space-3) p-(--space-4)">
              <div>
                <p className="text-(length:--font-size-body-xs) font-medium text-primary flex items-center gap-(--space-2)">
                  {s.device}
                  {s.current && <Badge color="success" size="sm">Current</Badge>}
                </p>
                <p className="text-(length:--font-size-tag) text-muted mt-(--space-1)">
                  {s.location} &middot; {s.time}
                </p>
              </div>
              {!s.current && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => toast(`Session on ${s.device} revoked`, 'info')}
                >
                  Revoke
                </Button>
              )}
            </Card>
          ))}
        </div>
      </div>

      <Divider />

      {/* Danger zone */}
      <Card padding="md" className="border-red-500/40">
        <h3 className="text-(length:--font-size-body) font-semibold text-red-500 mb-(--space-1)">
          Danger zone
        </h3>
        <p className="text-(length:--font-size-body-xs) text-muted mb-(--space-4)">
          Permanently delete your account and all associated data. This action cannot be undone.
        </p>
        <Button
          variant="danger"
          size="sm"
          onClick={() => toast('Account deletion requires confirmation via email', 'warning')}
        >
          Delete Account
        </Button>
      </Card>
    </div>
  )
}

/* ─── Notifications Tab ─── */

function NotificationsTab({ toast }: { toast: (msg: string, v?: 'success' | 'error' | 'warning' | 'info') => void }) {
  const [email, setEmail] = useState({
    productUpdates: true,
    securityAlerts: true,
    newsletter: false,
    weeklyDigest: true,
  })

  const [push, setPush] = useState({
    directMessages: true,
    mentions: true,
    comments: false,
    newFollowers: false,
  })

  const toggleEmail = (key: keyof typeof email) => {
    setEmail((prev) => ({ ...prev, [key]: !prev[key] }))
    toast('Notification preference updated', 'success')
  }

  const togglePush = (key: keyof typeof push) => {
    setPush((prev) => ({ ...prev, [key]: !prev[key] }))
    toast('Notification preference updated', 'success')
  }

  return (
    <div className="space-y-(--space-8)">
      {/* Email notifications */}
      <div>
        <h3 className="text-(length:--font-size-body) font-semibold text-primary mb-(--space-1)">
          Email notifications
        </h3>
        <p className="text-(length:--font-size-body-xs) text-muted mb-(--space-5)">
          Choose which emails you would like to receive.
        </p>
        <div className="space-y-(--space-4)">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-(length:--font-size-body-xs) font-medium text-primary">Product updates</p>
              <p className="text-(length:--font-size-tag) text-muted">News about features and improvements</p>
            </div>
            <Toggle checked={email.productUpdates} onChange={() => toggleEmail('productUpdates')} />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-(length:--font-size-body-xs) font-medium text-primary">Security alerts</p>
              <p className="text-(length:--font-size-tag) text-muted">Important notices about your account security</p>
            </div>
            <Toggle checked={email.securityAlerts} onChange={() => toggleEmail('securityAlerts')} />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-(length:--font-size-body-xs) font-medium text-primary">Newsletter</p>
              <p className="text-(length:--font-size-tag) text-muted">Monthly newsletter with tips and stories</p>
            </div>
            <Toggle checked={email.newsletter} onChange={() => toggleEmail('newsletter')} />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-(length:--font-size-body-xs) font-medium text-primary">Weekly digest</p>
              <p className="text-(length:--font-size-tag) text-muted">Summary of activity from the past week</p>
            </div>
            <Toggle checked={email.weeklyDigest} onChange={() => toggleEmail('weeklyDigest')} />
          </div>
        </div>
      </div>

      <Divider />

      {/* Push notifications */}
      <div>
        <h3 className="text-(length:--font-size-body) font-semibold text-primary mb-(--space-1)">
          Push notifications
        </h3>
        <p className="text-(length:--font-size-body-xs) text-muted mb-(--space-5)">
          Control what push notifications you receive on your devices.
        </p>
        <div className="space-y-(--space-4)">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-(length:--font-size-body-xs) font-medium text-primary">Direct messages</p>
              <p className="text-(length:--font-size-tag) text-muted">When someone sends you a message</p>
            </div>
            <Toggle checked={push.directMessages} onChange={() => togglePush('directMessages')} />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-(length:--font-size-body-xs) font-medium text-primary">Mentions</p>
              <p className="text-(length:--font-size-tag) text-muted">When someone mentions you in a post or comment</p>
            </div>
            <Toggle checked={push.mentions} onChange={() => togglePush('mentions')} />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-(length:--font-size-body-xs) font-medium text-primary">Comments on posts</p>
              <p className="text-(length:--font-size-tag) text-muted">When someone comments on your posts</p>
            </div>
            <Toggle checked={push.comments} onChange={() => togglePush('comments')} />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-(length:--font-size-body-xs) font-medium text-primary">New followers</p>
              <p className="text-(length:--font-size-tag) text-muted">When someone starts following you</p>
            </div>
            <Toggle checked={push.newFollowers} onChange={() => togglePush('newFollowers')} />
          </div>
        </div>
      </div>
    </div>
  )
}

/* ─── Appearance Tab ─── */

function AppearanceTab({ toast }: { toast: (msg: string, v?: 'success' | 'error' | 'warning' | 'info') => void }) {
  const [theme, setTheme] = useState('system')
  const [density, setDensity] = useState('comfortable')
  const [reduceMotion, setReduceMotion] = useState(false)

  return (
    <div className="space-y-(--space-8)">
      <div className="max-w-sm">
        <Select
          label="Theme preference"
          value={theme}
          onChange={(e) => {
            setTheme(e.target.value)
            toast('Theme updated', 'success')
          }}
          options={[
            { value: 'system', label: 'System' },
            { value: 'light', label: 'Light' },
            { value: 'dark', label: 'Dark' },
          ]}
        />
      </div>

      <div className="max-w-sm">
        <Select
          label="Density"
          value={density}
          onChange={(e) => {
            setDensity(e.target.value)
            toast('Density updated', 'success')
          }}
          options={[
            { value: 'comfortable', label: 'Comfortable' },
            { value: 'compact', label: 'Compact' },
          ]}
        />
      </div>

      <Divider />

      <div>
        <h3 className="text-(length:--font-size-body) font-semibold text-primary mb-(--space-1)">
          Accessibility
        </h3>
        <p className="text-(length:--font-size-body-xs) text-muted mb-(--space-4)">
          Adjust motion and animation preferences.
        </p>
        <Toggle
          checked={reduceMotion}
          onChange={(v) => {
            setReduceMotion(v)
            toast(v ? 'Motion reduced' : 'Motion enabled', 'info')
          }}
          label="Reduce motion"
        />
      </div>

      <div className="rounded-(--radius-inner) bg-bg-subtle p-(--space-4) mt-(--space-4)">
        <p className="text-(length:--font-size-tag) text-muted">
          Preferences are saved automatically.
        </p>
      </div>
    </div>
  )
}

/* ─── Main Page ─── */

export default function AccountPage() {
  const { toast } = useToast()

  return (
    <div className="min-h-screen bg-(--color-bg) py-12 px-7">
      <Container size="md">
        {/* Header */}
        <div className="mb-(--space-10)">
          <h1 className="text-(length:--font-size-section-title) font-bold text-primary tracking-tight">
            Account Settings
          </h1>
          <p className="text-(length:--font-size-body) text-muted mt-(--space-2)">
            Manage your profile and preferences
          </p>
        </div>

        {/* Tabs */}
        <Tabs
          tabs={[
            { label: 'Profile', content: <ProfileTab toast={toast} /> },
            { label: 'Security', content: <SecurityTab toast={toast} /> },
            { label: 'Notifications', content: <NotificationsTab toast={toast} /> },
            { label: 'Appearance', content: <AppearanceTab toast={toast} /> },
          ]}
        />
      </Container>
    </div>
  )
}
