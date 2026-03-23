import {
  Card, Input, Textarea, Toggle, Select, Button, ButtonGroup, FormField,
  FileUpload, RadioGroup,
} from '@/components/ui'
import { useState } from 'react'
import { useToast } from '@/components/ui'

export default function AdminSettings() {
  const [maintenance, setMaintenance] = useState(false)
  const [registrations, setRegistrations] = useState(true)
  const [timezone, setTimezone] = useState('utc')
  const { toast } = useToast()

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h1 className="text-(length:--font-size-feature-title) font-bold text-primary">General Settings</h1>
        <p className="text-(length:--font-size-small) text-secondary mt-0.5">Configure your application settings.</p>
      </div>

      <Card padding="lg">
        <h3 className="text-(length:--font-size-card-title-sm) font-bold text-primary mb-5">Site Information</h3>
        <div className="space-y-4">
          <FormField label="Site Name" required>
            <Input defaultValue="Startline" />
          </FormField>
          <FormField label="Site URL">
            <Input defaultValue="https://startline.dev" />
          </FormField>
          <FormField label="Description" hint="Shown in search engine results.">
            <Textarea defaultValue="The complete React starter template for SaaS products." rows={3} maxLength={160} showCount />
          </FormField>
          <FormField label="Logo">
            <FileUpload accept="image/*" hint="SVG or PNG, max 512KB" />
          </FormField>
        </div>
      </Card>

      <Card padding="lg">
        <h3 className="text-(length:--font-size-card-title-sm) font-bold text-primary mb-5">Preferences</h3>
        <div className="space-y-5">
          <FormField label="Default Language">
            <Select
              defaultValue="en"
              options={[
                { value: 'en', label: 'English' },
                { value: 'es', label: 'Español' },
                { value: 'fr', label: 'Français' },
                { value: 'de', label: 'Deutsch' },
              ]}
            />
          </FormField>
          <FormField label="Timezone">
            <RadioGroup
              name="timezone"
              value={timezone}
              onChange={setTimezone}
              variant="cards"
              options={[
                { value: 'utc', label: 'UTC', description: 'Coordinated Universal Time' },
                { value: 'pst', label: 'PST', description: 'Pacific Standard Time (UTC-8)' },
                { value: 'est', label: 'EST', description: 'Eastern Standard Time (UTC-5)' },
              ]}
            />
          </FormField>
        </div>
      </Card>

      <Card padding="lg">
        <h3 className="text-(length:--font-size-card-title-sm) font-bold text-primary mb-5">Access Control</h3>
        <div className="space-y-5">
          <Toggle checked={registrations} onChange={setRegistrations} label="Allow new user registrations" />
          <Toggle checked={maintenance} onChange={setMaintenance} label="Maintenance mode" />
          {maintenance && (
            <FormField label="Maintenance Message">
              <Textarea defaultValue="We're currently performing scheduled maintenance. Please check back soon." rows={2} />
            </FormField>
          )}
        </div>
      </Card>

      <ButtonGroup align="right">
        <Button variant="ghost" size="sm">Reset</Button>
        <Button size="sm" onClick={() => toast('Settings saved!', 'success')}>Save Settings</Button>
      </ButtonGroup>
    </div>
  )
}
