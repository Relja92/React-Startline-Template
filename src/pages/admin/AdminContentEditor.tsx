import {
  Card, Input, Textarea, Select, Toggle, FileUpload, Button, ButtonGroup,
  FormField, BackButton, Badge, Divider,
} from '@/components/ui'
import { useToast } from '@/components/ui'
import { useState } from 'react'
import { ROUTES } from '@/lib/routes'

export default function AdminContentEditor() {
  const { toast } = useToast()
  const [publish, setPublish] = useState(false)

  return (
    <div className="space-y-6 max-w-3xl">
      <BackButton label="Back to content" to={ROUTES.ADMIN_CONTENT} />

      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-(length:--font-size-feature-title) font-bold text-primary">New Post</h1>
          <p className="text-(length:--font-size-small) text-secondary mt-0.5">Create a new piece of content.</p>
        </div>
        <Badge color="warning" size="sm">Draft</Badge>
      </div>

      <Card padding="lg">
        <div className="space-y-5">
          <FormField label="Title" required>
            <Input placeholder="Enter post title..." />
          </FormField>

          <FormField label="Slug" hint="Auto-generated from title. Edit to customize.">
            <Input placeholder="getting-started-with-startline" />
          </FormField>

          <FormField label="Category">
            <Select
              placeholder="Select category"
              options={[
                { value: 'engineering', label: 'Engineering' },
                { value: 'design', label: 'Design' },
                { value: 'product', label: 'Product' },
                { value: 'business', label: 'Business' },
              ]}
            />
          </FormField>

          <FormField label="Content" required>
            <Textarea placeholder="Write your content here..." rows={10} autoResize showCount maxLength={10000} />
          </FormField>

          <FormField label="Excerpt" hint="Short summary shown in blog listings.">
            <Textarea placeholder="A brief description of this post..." rows={3} maxLength={300} showCount />
          </FormField>

          <Divider />

          <FormField label="Cover Image">
            <FileUpload accept="image/*" hint="Recommended size: 1200x630px. PNG or JPG." />
          </FormField>

          <Divider />

          <div className="flex items-center justify-between">
            <Toggle checked={publish} onChange={setPublish} label="Publish immediately" />
          </div>
        </div>
      </Card>

      <ButtonGroup align="right">
        <Button variant="ghost" size="sm">Save as Draft</Button>
        <Button size="sm" onClick={() => toast(publish ? 'Post published!' : 'Draft saved!', 'success')}>
          {publish ? 'Publish' : 'Save Draft'}
        </Button>
      </ButtonGroup>
    </div>
  )
}
