import { useState } from 'react'
import { Card, Textarea, Input, Button, ButtonGroup, FileUpload, Toggle, FormField, Badge } from '@/components/ui'
import { useToast } from '@/components/ui'

export default function SocialCreate() {
  const { toast } = useToast()
  const [caption, setCaption] = useState('')
  const [location, setLocation] = useState('')
  const [altText, setAltText] = useState('')
  const [comments, setComments] = useState(true)

  return (
    <div className="max-w-xl mx-auto p-(--space-4) lg:p-(--space-6)">
      <h1 className="text-(length:--font-size-card-title-lg) font-bold text-primary mb-6">Create New Post</h1>

      <div className="space-y-5">
        {/* Upload */}
        <Card padding="none" className="overflow-hidden">
          <FileUpload
            accept="image/*,video/*"
            multiple
            label="Drag photos or videos here"
            hint="JPEG, PNG, MP4 — up to 50MB"
          />
        </Card>

        {/* Caption */}
        <FormField label="Caption">
          <Textarea
            placeholder="Write a caption..."
            value={caption}
            onChange={(e) => setCaption(e.currentTarget.value)}
            maxLength={2200}
            showCount
            autoResize
            rows={4}
          />
        </FormField>

        {/* Location */}
        <FormField label="Location">
          <Input placeholder="Add location..." value={location} onChange={(e) => setLocation(e.currentTarget.value)} />
        </FormField>

        {/* Alt text */}
        <FormField label="Alt Text" hint="Describe the image for accessibility">
          <Input placeholder="Describe what's in the photo..." value={altText} onChange={(e) => setAltText(e.currentTarget.value)} />
        </FormField>

        {/* Tags */}
        <FormField label="Tags">
          <Input placeholder="#photography #travel #nature" />
          <div className="flex flex-wrap gap-1 mt-2">
            {['photography', 'nature', 'travel'].map((tag) => (
              <Badge key={tag} color="brand" size="sm">#{tag}</Badge>
            ))}
          </div>
        </FormField>

        {/* Settings */}
        <Card padding="md">
          <h3 className="text-(length:--font-size-small) font-semibold text-primary mb-3">Post Settings</h3>
          <div className="space-y-3">
            <Toggle checked={comments} onChange={setComments} label="Allow comments" />
            <Toggle checked={true} onChange={() => {}} label="Allow sharing" />
            <Toggle checked={false} onChange={() => {}} label="Hide like count" />
          </div>
        </Card>

        {/* Actions */}
        <ButtonGroup align="right">
          <Button variant="ghost" size="sm">Save as Draft</Button>
          <Button size="sm" onClick={() => toast('Post published! 🎉', 'success')}>
            Share Post
          </Button>
        </ButtonGroup>
      </div>
    </div>
  )
}
