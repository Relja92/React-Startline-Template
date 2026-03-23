import { useState } from 'react'
import {
  Stepper,
  Button,
  Card,
  Input,
  Select,
  Toggle,
  Avatar,
  Badge,
  Container,
  FileUpload,
} from '@/components/ui'

const steps = [
  { label: 'Welcome', description: 'Get started' },
  { label: 'Profile', description: 'About you' },
  { label: 'Preferences', description: 'Your settings' },
  { label: 'Complete', description: 'All done!' },
]

const roleOptions = [
  { value: 'developer', label: 'Developer' },
  { value: 'designer', label: 'Designer' },
  { value: 'pm', label: 'Product Manager' },
  { value: 'other', label: 'Other' },
]

const timezoneOptions = [
  { value: 'utc-8', label: '(UTC-8) Pacific Time' },
  { value: 'utc-5', label: '(UTC-5) Eastern Time' },
  { value: 'utc+0', label: '(UTC+0) Greenwich Mean Time' },
  { value: 'utc+1', label: '(UTC+1) Central European Time' },
  { value: 'utc+3', label: '(UTC+3) Moscow Time' },
  { value: 'utc+5:30', label: '(UTC+5:30) India Standard Time' },
  { value: 'utc+8', label: '(UTC+8) China Standard Time' },
  { value: 'utc+9', label: '(UTC+9) Japan Standard Time' },
  { value: 'utc+10', label: '(UTC+10) Australian Eastern Time' },
]

export default function OnboardingPage() {
  const [step, setStep] = useState(0)
  const [profile, setProfile] = useState({
    name: '',
    email: 'you@example.com',
    role: '',
  })
  const [prefs, setPrefs] = useState({
    notifications: true,
    darkMode: false,
    digest: true,
    marketing: false,
    timezone: '',
  })
  const [avatarFile, setAvatarFile] = useState<string | null>(null)

  const updateProfile = (field: string, value: string) =>
    setProfile((prev) => ({ ...prev, [field]: value }))

  const updatePrefs = (field: string, value: boolean | string) =>
    setPrefs((prev) => ({ ...prev, [field]: value }))

  const handleAvatarUpload = (files: File[]) => {
    if (files.length > 0) {
      setAvatarFile(URL.createObjectURL(files[0]))
    }
  }

  return (
    <div className="min-h-screen bg-(--color-bg-alt) flex items-center justify-center py-(--space-10)">
      <Container size="sm">
        <Card padding="xl" rounded="lg" className="space-y-(--space-8)">
          {/* Stepper */}
          <Stepper steps={steps} currentStep={step} orientation="horizontal" />

          {/* Step content */}
          <div className="min-h-[360px] flex flex-col">
            {/* Step 0: Welcome */}
            {step === 0 && (
              <div className="flex-1 flex flex-col items-center justify-center text-center space-y-(--space-6)">
                <div className="text-6xl">🚀</div>
                <div className="space-y-(--space-3)">
                  <h1 className="text-(length:--font-size-section-title) font-bold text-primary">
                    Welcome to Startline
                  </h1>
                  <p className="text-(length:--font-size-body) text-secondary max-w-md mx-auto leading-relaxed">
                    Let's get your workspace set up in just a few steps. We'll
                    personalize your experience so you can hit the ground
                    running.
                  </p>
                </div>
                <Badge color="brand" size="lg" icon={<span>⚡</span>}>
                  Takes less than 2 minutes
                </Badge>
              </div>
            )}

            {/* Step 1: Profile */}
            {step === 1 && (
              <div className="flex-1 space-y-(--space-6)">
                <div className="space-y-(--space-2)">
                  <h2 className="text-(length:--font-size-card-title) font-bold text-primary">
                    Set up your profile
                  </h2>
                  <p className="text-(length:--font-size-body-xs) text-secondary">
                    Tell us a bit about yourself so your team can find you.
                  </p>
                </div>

                {/* Avatar upload */}
                <div className="flex items-center gap-(--space-5)">
                  <Avatar
                    name={profile.name || 'User'}
                    src={avatarFile || undefined}
                    size="xl"
                    color="brand"
                  />
                  <div className="flex-1">
                    <FileUpload
                      accept="image/*"
                      maxSize={5 * 1024 * 1024}
                      onFiles={handleAvatarUpload}
                      label="Upload a profile photo"
                      hint="PNG or JPG, up to 5MB"
                      className="py-(--space-4)"
                    />
                  </div>
                </div>

                {/* Form fields */}
                <div className="space-y-(--space-4)">
                  <Input
                    label="Full name"
                    placeholder="Enter your name"
                    value={profile.name}
                    onChange={(e) =>
                      updateProfile(
                        'name',
                        (e.target as HTMLInputElement).value
                      )
                    }
                  />
                  <Input
                    label="Email address"
                    type="email"
                    value={profile.email}
                    onChange={(e) =>
                      updateProfile(
                        'email',
                        (e.target as HTMLInputElement).value
                      )
                    }
                  />
                  <Select
                    label="Role"
                    placeholder="Select your role"
                    options={roleOptions}
                    value={profile.role}
                    onChange={(e) => updateProfile('role', e.target.value)}
                  />
                </div>
              </div>
            )}

            {/* Step 2: Preferences */}
            {step === 2 && (
              <div className="flex-1 space-y-(--space-6)">
                <div className="space-y-(--space-2)">
                  <h2 className="text-(length:--font-size-card-title) font-bold text-primary">
                    Your preferences
                  </h2>
                  <p className="text-(length:--font-size-body-xs) text-secondary">
                    Customize your experience. You can always change these
                    later in settings.
                  </p>
                </div>

                <div className="space-y-(--space-5)">
                  <Card padding="sm" hover="none" className="space-y-(--space-4) p-(--space-5)">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-(length:--font-size-body-xs) font-medium text-primary">
                          Email notifications
                        </p>
                        <p className="text-(length:--font-size-tag) text-muted">
                          Receive updates about activity in your workspace
                        </p>
                      </div>
                      <Toggle
                        checked={prefs.notifications}
                        onChange={(v) => updatePrefs('notifications', v)}
                      />
                    </div>

                    <div className="h-px bg-border" />

                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-(length:--font-size-body-xs) font-medium text-primary">
                          Dark mode
                        </p>
                        <p className="text-(length:--font-size-tag) text-muted">
                          Use a darker color scheme for the interface
                        </p>
                      </div>
                      <Toggle
                        checked={prefs.darkMode}
                        onChange={(v) => updatePrefs('darkMode', v)}
                      />
                    </div>

                    <div className="h-px bg-border" />

                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-(length:--font-size-body-xs) font-medium text-primary">
                          Weekly digest
                        </p>
                        <p className="text-(length:--font-size-tag) text-muted">
                          Get a summary of your team's activity every Monday
                        </p>
                      </div>
                      <Toggle
                        checked={prefs.digest}
                        onChange={(v) => updatePrefs('digest', v)}
                      />
                    </div>

                    <div className="h-px bg-border" />

                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-(length:--font-size-body-xs) font-medium text-primary">
                          Marketing emails
                        </p>
                        <p className="text-(length:--font-size-tag) text-muted">
                          Hear about new features and product updates
                        </p>
                      </div>
                      <Toggle
                        checked={prefs.marketing}
                        onChange={(v) => updatePrefs('marketing', v)}
                      />
                    </div>
                  </Card>

                  <Select
                    label="Timezone"
                    placeholder="Select your timezone"
                    options={timezoneOptions}
                    value={prefs.timezone}
                    onChange={(e) => updatePrefs('timezone', e.target.value)}
                  />
                </div>
              </div>
            )}

            {/* Step 3: Complete */}
            {step === 3 && (
              <div className="flex-1 flex flex-col items-center justify-center text-center space-y-(--space-6)">
                <div className="w-16 h-16 rounded-full bg-success/10 flex items-center justify-center">
                  <svg
                    width="32"
                    height="32"
                    viewBox="0 0 32 32"
                    fill="none"
                    className="text-success"
                  >
                    <path
                      d="M8 16l6 6L24 10"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>

                <div className="space-y-(--space-2)">
                  <h2 className="text-(length:--font-size-section-title) font-bold text-primary">
                    You're all set!
                  </h2>
                  <p className="text-(length:--font-size-body) text-secondary max-w-sm mx-auto">
                    Your workspace is ready. Here's a summary of your setup:
                  </p>
                </div>

                <Card padding="sm" hover="none" className="w-full max-w-sm text-left p-(--space-5)">
                  <div className="space-y-(--space-3)">
                    <div className="flex items-center justify-between">
                      <span className="text-(length:--font-size-tag) text-muted">Name</span>
                      <span className="text-(length:--font-size-body-xs) font-medium text-primary">
                        {profile.name || 'Not provided'}
                      </span>
                    </div>
                    <div className="h-px bg-border" />
                    <div className="flex items-center justify-between">
                      <span className="text-(length:--font-size-tag) text-muted">Email</span>
                      <span className="text-(length:--font-size-body-xs) font-medium text-primary">
                        {profile.email}
                      </span>
                    </div>
                    <div className="h-px bg-border" />
                    <div className="flex items-center justify-between">
                      <span className="text-(length:--font-size-tag) text-muted">Role</span>
                      <Badge color="brand" size="sm">
                        {roleOptions.find((r) => r.value === profile.role)?.label || 'Not selected'}
                      </Badge>
                    </div>
                    <div className="h-px bg-border" />
                    <div className="flex items-center justify-between">
                      <span className="text-(length:--font-size-tag) text-muted">
                        Notifications
                      </span>
                      <Badge color={prefs.notifications ? 'success' : 'neutral'} size="sm">
                        {prefs.notifications ? 'On' : 'Off'}
                      </Badge>
                    </div>
                    <div className="h-px bg-border" />
                    <div className="flex items-center justify-between">
                      <span className="text-(length:--font-size-tag) text-muted">Dark mode</span>
                      <Badge color={prefs.darkMode ? 'success' : 'neutral'} size="sm">
                        {prefs.darkMode ? 'On' : 'Off'}
                      </Badge>
                    </div>
                  </div>
                </Card>
              </div>
            )}
          </div>

          {/* Navigation buttons */}
          <div className="flex items-center justify-between pt-(--space-4) border-t border-border">
            {step === 0 && (
              <>
                <div />
                <Button variant="primary" size="lg" onClick={() => setStep(1)}>
                  Get Started
                </Button>
              </>
            )}

            {step === 1 && (
              <>
                <Button variant="ghost" size="md" onClick={() => setStep(0)}>
                  Back
                </Button>
                <Button variant="primary" size="md" onClick={() => setStep(2)}>
                  Continue
                </Button>
              </>
            )}

            {step === 2 && (
              <>
                <Button variant="ghost" size="md" onClick={() => setStep(1)}>
                  Back
                </Button>
                <Button variant="primary" size="md" onClick={() => setStep(3)}>
                  Continue
                </Button>
              </>
            )}

            {step === 3 && (
              <>
                <Button variant="ghost" size="md" onClick={() => setStep(2)}>
                  Back
                </Button>
                <Button
                  as="a"
                  href="/admin"
                  variant="primary"
                  size="lg"
                >
                  Go to Dashboard
                </Button>
              </>
            )}
          </div>
        </Card>
      </Container>
    </div>
  )
}
