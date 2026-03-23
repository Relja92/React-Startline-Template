import { useState } from 'react'
import { Card, Input, Toggle, Button, FormField, Tabs,  Avatar } from '@/components/ui'
import { useToast } from '@/components/ui'

export default function SocialSettings() {
  const { toast } = useToast()
  const [isPrivate, setIsPrivate] = useState(false)
  const [showActivity, setShowActivity] = useState(true)
  const [pushLikes, setPushLikes] = useState(true)
  const [pushComments, setPushComments] = useState(true)
  const [pushFollows, setPushFollows] = useState(false)
  const [pushDms, setPushDms] = useState(true)

  return (
    <div className="max-w-2xl mx-auto p-(--space-4) lg:p-(--space-6)">
      <h1 className="text-(length:--font-size-card-title-lg) font-bold text-primary mb-6">Settings</h1>

      <Tabs tabs={[
        {
          label: 'Account',
          content: (
            <div className="space-y-5 pt-4">
              <Card padding="md">
                <h3 className="text-(length:--font-size-small) font-semibold text-primary mb-4">Profile</h3>
                <div className="flex items-center gap-4 mb-5">
                  <Avatar name="Jane Doe" size="xl" color="brand" />
                  <Button variant="secondary" size="sm">Change Photo</Button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <FormField label="Username"><Input defaultValue="jane_doe" /></FormField>
                  <FormField label="Name"><Input defaultValue="Jane Doe" /></FormField>
                  <FormField label="Email"><Input defaultValue="jane@example.com" type="email" /></FormField>
                  <FormField label="Phone"><Input placeholder="+1 (555) 000-0000" /></FormField>
                </div>
                <FormField label="Bio" className="mt-4">
                  <Input defaultValue="Building cool stuff 🚀 | Photography 📸" />
                </FormField>
                <Button size="sm" className="mt-4" onClick={() => toast('Profile saved!', 'success')}>Save Changes</Button>
              </Card>
            </div>
          ),
        },
        {
          label: 'Privacy',
          content: (
            <div className="space-y-5 pt-4">
              <Card padding="md">
                <h3 className="text-(length:--font-size-small) font-semibold text-primary mb-4">Privacy</h3>
                <div className="space-y-4">
                  <Toggle checked={isPrivate} onChange={setIsPrivate} label="Private account" />
                  <Toggle checked={showActivity} onChange={setShowActivity} label="Show activity status" />
                  <Toggle checked={true} onChange={() => {}} label="Allow mentions from everyone" />
                  <Toggle checked={false} onChange={() => {}} label="Allow message requests" />
                </div>
              </Card>
              <Card padding="md">
                <h3 className="text-(length:--font-size-small) font-semibold text-primary mb-4">Blocked Accounts</h3>
                <p className="text-(length:--font-size-small) text-muted">You haven't blocked anyone yet.</p>
              </Card>
            </div>
          ),
        },
        {
          label: 'Notifications',
          content: (
            <div className="space-y-5 pt-4">
              <Card padding="md">
                <h3 className="text-(length:--font-size-small) font-semibold text-primary mb-4">Push Notifications</h3>
                <div className="space-y-4">
                  <Toggle checked={pushLikes} onChange={setPushLikes} label="Likes" />
                  <Toggle checked={pushComments} onChange={setPushComments} label="Comments" />
                  <Toggle checked={pushFollows} onChange={setPushFollows} label="New followers" />
                  <Toggle checked={pushDms} onChange={setPushDms} label="Direct messages" />
                  <Toggle checked={true} onChange={() => {}} label="Story reactions" />
                </div>
              </Card>
            </div>
          ),
        },
      ]} />
    </div>
  )
}
