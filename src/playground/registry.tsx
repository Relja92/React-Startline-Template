// ─── Component Registry ───
// Every component in the design system is registered here with its props.
// The playground reads this to auto-generate controls and preview.

import type { ComponentEntry } from './types'
import { useState } from 'react'
import {
  Button, Badge, Avatar, AvatarGroup, IconBox, Card, Input, Select, Toggle,
  Checkbox, Label, Textarea, Switch, NumberInput, PinInput, FormField,
  CheckList, ButtonGroup, LinkArrow, StatCard, NotificationPill,
  Alert, Tooltip, CopyButton, Spinner, Banner,
  Breadcrumb, Pagination, Stepper, BackButton,
  Progress, Tag, Rating, Meter, TruncatedText, Stat,
  AnimatedCounter, CountdownTimer, Divider, Kbd,
  RadioGroup, SearchInput, Slider,
  StatsRow, SocialProof, TestimonialCard,
  InlineCode, CodeBlock,
  // Additional
  Accordion, Modal, Drawer, CommandPalette, ConfirmDialog, DropdownMenu, Popover,
  Tabs, DataTable, Timeline, Skeleton, SkeletonCard, SkeletonUser, SkeletonStat,
  SkeletonText, SkeletonTable, SkeletonDashboard, SkeletonForm, EmptyState, SuccessState,
  FeatureCard, ChangelogEntry, Callout, ComparisonTable, PricingCard,
  Container, Grid, Stack, Center, Wrap, SplitSection, AspectRatio,
  ScrollArea, Collapsible, Sticky, SectionHeader, MarqueeStrip, LogoCloud,
  HeroSection, CookieBanner, DescriptionList, InlineEdit, FileUpload,
  Sidebar, AppShell,
  Portal, Overlay, VisuallyHidden, useToast,
  AnchorNav, NavLink,
  Table, TableHeader, TableBody, TableRow, TableHead, TableCell,
  SectionWrapper, ThemeSwitcher,
} from '@/components/ui'

export const registry: ComponentEntry[] = [
  // ─── PRIMITIVES ───
  {
    name: 'Button',
    category: 'Primitives',
    description: 'Versatile button with variant, size, and shape options.',
    component: Button,
    props: {
      children: { type: 'children', default: 'Click me' },
      variant: { type: 'select', options: ['primary', 'secondary', 'ghost', 'danger'], default: 'primary' },
      size: { type: 'select', options: ['sm', 'md', 'lg'], default: 'md' },
      pill: { type: 'boolean', default: true },
      disabled: { type: 'boolean', default: false },
    },
  },
  {
    name: 'Badge',
    category: 'Primitives',
    description: 'Inline label for statuses, categories, or highlights.',
    component: Badge,
    props: {
      children: { type: 'children', default: 'Active' },
      color: { type: 'select', options: ['brand', 'success', 'warning', 'purple', 'neutral'], default: 'brand' },
      size: { type: 'select', options: ['sm', 'md', 'lg'], default: 'md' },
      pill: { type: 'boolean', default: true },
    },
  },
  {
    name: 'Avatar',
    category: 'Primitives',
    description: 'Circular avatar with initials fallback and status dot.',
    component: Avatar,
    props: {
      name: { type: 'text', default: 'John Doe' },
      size: { type: 'select', options: ['xs', 'sm', 'md', 'lg', 'xl'], default: 'md' },
      color: { type: 'select', options: ['brand', 'purple', 'success', 'warning', 'neutral'], default: 'brand' },
      status: { type: 'select', options: ['', 'online', 'offline', 'away'], default: '' },
    },
  },
  {
    name: 'AvatarGroup',
    category: 'Primitives',
    description: 'Overlapping avatar stack with +N counter.',
    component: AvatarGroup,
    props: {
      max: { type: 'number', default: 4, min: 1, max: 10 },
      size: { type: 'select', options: ['sm', 'md', 'lg'], default: 'md' },
    },
    customRender: (props) => (
      <AvatarGroup
        avatars={[{ name: 'Alex' }, { name: 'Sarah' }, { name: 'Mike' }, { name: 'Emma' }, { name: 'James' }]}
        max={props.max as number}
        size={props.size as 'sm' | 'md' | 'lg'}
      />
    ),
  },
  {
    name: 'IconBox',
    category: 'Primitives',
    description: 'Rounded icon container with size and color options.',
    component: IconBox,
    props: {
      size: { type: 'select', options: ['sm', 'md', 'lg', 'xl'], default: 'lg' },
      color: { type: 'select', options: ['brand', 'success', 'warning', 'purple', 'neutral'], default: 'brand' },
      hoverable: { type: 'boolean', default: false },
    },
    customRender: (props) => (
      <div className="group">
        <IconBox {...props as Record<string, unknown>}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--color-brand)" strokeWidth="2"><path d="M12 5v14M5 12h14" /></svg>
        </IconBox>
      </div>
    ),
  },
  {
    name: 'Card',
    category: 'Primitives',
    description: 'Flexible container with padding and hover presets.',
    component: Card,
    props: {
      padding: { type: 'select', options: ['none', 'sm', 'md', 'lg', 'xl'], default: 'md' },
      hover: { type: 'select', options: ['none', 'lift', 'glow', 'both'], default: 'none' },
      rounded: { type: 'select', options: ['default', 'lg'], default: 'default' },
      bordered: { type: 'boolean', default: true },
    },
    customRender: (props) => (
      <Card {...props as Record<string, unknown>}>
        <h4 className="font-bold text-primary mb-1">Card Title</h4>
        <p className="text-sm text-secondary">Card content goes here. Hover to see the effect.</p>
      </Card>
    ),
  },
  {
    name: 'Label',
    category: 'Primitives',
    description: 'Standalone form label with optional required indicator.',
    component: Label,
    props: {
      children: { type: 'children', default: 'Email address' },
      required: { type: 'boolean', default: false },
    },
  },
  {
    name: 'Input',
    category: 'Forms',
    description: 'Text input with label, hint, and error state.',
    component: Input,
    props: {
      label: { type: 'text', default: 'Email' },
      placeholder: { type: 'text', default: 'you@example.com' },
      hint: { type: 'text', default: '' },
      error: { type: 'text', default: '' },
      disabled: { type: 'boolean', default: false },
    },
  },
  {
    name: 'Textarea',
    category: 'Forms',
    description: 'Textarea with auto-resize and character count.',
    component: Textarea,
    props: {
      label: { type: 'text', default: 'Bio' },
      placeholder: { type: 'text', default: 'Tell us about yourself...' },
      maxLength: { type: 'number', default: 200, min: 0, max: 1000 },
      showCount: { type: 'boolean', default: true },
      autoResize: { type: 'boolean', default: true },
      error: { type: 'text', default: '' },
    },
  },
  {
    name: 'Select',
    category: 'Forms',
    description: 'Dropdown select with label and error state.',
    component: Select,
    props: {
      label: { type: 'text', default: 'Plan' },
      placeholder: { type: 'text', default: 'Choose a plan' },
      error: { type: 'text', default: '' },
    },
    customRender: (props) => (
      <Select
        label={props.label as string}
        placeholder={props.placeholder as string}
        error={props.error as string}
        options={[
          { value: 'starter', label: 'Starter — $9/mo' },
          { value: 'pro', label: 'Pro — $29/mo' },
          { value: 'enterprise', label: 'Enterprise — $99/mo' },
        ]}
      />
    ),
  },
  {
    name: 'Toggle',
    category: 'Forms',
    description: 'Toggle switch with optional label.',
    component: Toggle,
    props: {
      label: { type: 'text', default: 'Enable notifications' },
      size: { type: 'select', options: ['sm', 'md'], default: 'md' },
      disabled: { type: 'boolean', default: false },
    },
    wrapper: 'stateful',
  },
  {
    name: 'Checkbox',
    category: 'Forms',
    description: 'Checkbox with optional label.',
    component: Checkbox,
    props: {
      label: { type: 'text', default: 'I agree to the terms' },
      disabled: { type: 'boolean', default: false },
    },
    wrapper: 'stateful',
  },
  {
    name: 'Switch',
    category: 'Forms',
    description: 'Labeled on/off switch with text on both sides.',
    component: Switch,
    props: {
      labelOff: { type: 'text', default: 'Monthly' },
      labelOn: { type: 'text', default: 'Annual' },
      disabled: { type: 'boolean', default: false },
    },
    wrapper: 'stateful',
  },
  {
    name: 'NumberInput',
    category: 'Forms',
    description: 'Numeric input with increment/decrement buttons.',
    component: NumberInput,
    props: {
      label: { type: 'text', default: 'Quantity' },
      min: { type: 'number', default: 1, min: 0, max: 100 },
      max: { type: 'number', default: 20, min: 1, max: 1000 },
      step: { type: 'number', default: 1, min: 1, max: 10 },
      disabled: { type: 'boolean', default: false },
    },
    wrapper: 'stateful',
  },
  {
    name: 'PinInput',
    category: 'Forms',
    description: 'OTP / verification code input.',
    component: PinInput,
    props: {
      length: { type: 'number', default: 6, min: 4, max: 8 },
      mask: { type: 'boolean', default: false },
      disabled: { type: 'boolean', default: false },
      error: { type: 'boolean', default: false },
    },
  },
  {
    name: 'Slider',
    category: 'Forms',
    description: 'Range slider with label and value display.',
    component: Slider,
    props: {
      label: { type: 'text', default: 'Volume' },
      min: { type: 'number', default: 0, min: 0, max: 100 },
      max: { type: 'number', default: 100, min: 1, max: 1000 },
      showValue: { type: 'boolean', default: true },
      color: { type: 'select', options: ['brand', 'success', 'purple'], default: 'brand' },
    },
    wrapper: 'stateful',
  },
  {
    name: 'SearchInput',
    category: 'Forms',
    description: 'Search input with icon, clear button, and shortcut hint.',
    component: SearchInput,
    props: {
      placeholder: { type: 'text', default: 'Search...' },
      shortcut: { type: 'text', default: '⌘K' },
    },
    wrapper: 'stateful',
  },
  {
    name: 'RadioGroup',
    category: 'Forms',
    description: 'Radio button group with default and card variants.',
    component: RadioGroup,
    props: {
      variant: { type: 'select', options: ['default', 'cards'], default: 'default' },
    },
    customRender: (props) => (
      <RadioGroup
        name="playground-radio"
        value="monthly"
        onChange={() => {}}
        variant={props.variant as 'default' | 'cards'}
        options={[
          { value: 'monthly', label: 'Monthly', description: '$29/month' },
          { value: 'annual', label: 'Annual', description: '$24/month' },
        ]}
      />
    ),
  },
  {
    name: 'FormField',
    category: 'Forms',
    description: 'Wraps label + form control + hint/error.',
    component: FormField,
    props: {
      label: { type: 'text', default: 'Email' },
      required: { type: 'boolean', default: false },
      hint: { type: 'text', default: "We'll never share your email" },
      error: { type: 'text', default: '' },
    },
    customRender: (props) => (
      <FormField {...props as Record<string, unknown>}>
        <Input placeholder="you@example.com" />
      </FormField>
    ),
  },

  // ─── FEEDBACK ───
  {
    name: 'Alert',
    category: 'Feedback',
    description: 'Persistent inline alert banner.',
    component: Alert,
    props: {
      children: { type: 'children', default: 'Your changes have been saved.' },
      variant: { type: 'select', options: ['info', 'success', 'warning', 'error'], default: 'info' },
      title: { type: 'text', default: '' },
      dismissible: { type: 'boolean', default: false },
    },
  },
  {
    name: 'Banner',
    category: 'Feedback',
    description: 'Top-of-page announcement bar.',
    component: Banner,
    props: {
      children: { type: 'children', default: 'New feature available!' },
      variant: { type: 'select', options: ['info', 'success', 'warning', 'error', 'brand'], default: 'brand' },
      dismissible: { type: 'boolean', default: true },
    },
  },
  {
    name: 'Spinner',
    category: 'Feedback',
    description: 'Animated loading spinner.',
    component: Spinner,
    props: {
      size: { type: 'select', options: ['xs', 'sm', 'md', 'lg'], default: 'md' },
      color: { type: 'select', options: ['brand', 'white', 'muted'], default: 'brand' },
    },
  },
  {
    name: 'CopyButton',
    category: 'Feedback',
    description: 'Click to copy with "Copied!" feedback.',
    component: CopyButton,
    props: {
      text: { type: 'text', default: 'sk-1234-abcd-5678' },
      label: { type: 'text', default: 'Copy' },
      copiedLabel: { type: 'text', default: 'Copied!' },
    },
  },
  {
    name: 'Tooltip',
    category: 'Feedback',
    description: 'Hover tooltip with configurable position.',
    component: Tooltip,
    props: {
      content: { type: 'text', default: 'This is a tooltip' },
      position: { type: 'select', options: ['top', 'bottom', 'left', 'right'], default: 'top' },
    },
    customRender: (props) => (
      <Tooltip content={props.content as string} position={props.position as 'top'}>
        <Button variant="secondary" size="sm">Hover me</Button>
      </Tooltip>
    ),
  },
  {
    name: 'NotificationPill',
    category: 'Feedback',
    description: 'Floating notification pill with animation.',
    component: NotificationPill,
    props: {
      text: { type: 'text', default: '+$49.99' },
      icon: { type: 'select', options: ['plus', 'check', 'star'], default: 'plus' },
      color: { type: 'select', options: ['success', 'brand', 'warning'], default: 'success' },
      animate: { type: 'select', options: ['float-1', 'float-2', 'none'], default: 'none' },
    },
  },

  // ─── NAVIGATION ───
  {
    name: 'Breadcrumb',
    category: 'Navigation',
    description: 'Breadcrumb navigation for page hierarchies.',
    component: Breadcrumb,
    props: {},
    customRender: () => (
      <Breadcrumb items={[{ label: 'Home', href: '#' }, { label: 'Settings', href: '#' }, { label: 'Profile' }]} />
    ),
  },
  {
    name: 'Pagination',
    category: 'Navigation',
    description: 'Page navigation with numbered buttons.',
    component: Pagination,
    props: {
      totalPages: { type: 'number', default: 10, min: 1, max: 50 },
    },
    wrapper: 'stateful',
  },
  {
    name: 'Stepper',
    category: 'Navigation',
    description: 'Multi-step progress indicator.',
    component: Stepper,
    props: {
      currentStep: { type: 'number', default: 1, min: 0, max: 3 },
      orientation: { type: 'select', options: ['horizontal', 'vertical'], default: 'horizontal' },
    },
    customRender: (props) => (
      <Stepper
        currentStep={props.currentStep as number}
        orientation={props.orientation as 'horizontal'}
        steps={[
          { label: 'Account', description: 'Create account' },
          { label: 'Profile', description: 'Set up profile' },
          { label: 'Payment', description: 'Add billing' },
          { label: 'Complete', description: 'All done!' },
        ]}
      />
    ),
  },
  {
    name: 'BackButton',
    category: 'Navigation',
    description: '"← Back" navigation button.',
    component: BackButton,
    props: {
      label: { type: 'text', default: 'Back to dashboard' },
    },
  },

  // ─── DATA DISPLAY ───
  {
    name: 'Progress',
    category: 'Data Display',
    description: 'Progress bar with size and color options.',
    component: Progress,
    props: {
      value: { type: 'number', default: 65, min: 0, max: 100 },
      size: { type: 'select', options: ['sm', 'md', 'lg'], default: 'md' },
      color: { type: 'select', options: ['brand', 'success', 'warning', 'purple'], default: 'brand' },
      showLabel: { type: 'boolean', default: true },
      label: { type: 'text', default: 'Upload progress' },
    },
  },
  {
    name: 'Meter',
    category: 'Data Display',
    description: 'Gauge with color-changing thresholds.',
    component: Meter,
    props: {
      value: { type: 'number', default: 72, min: 0, max: 100 },
      low: { type: 'number', default: 33, min: 0, max: 100 },
      high: { type: 'number', default: 66, min: 0, max: 100 },
      label: { type: 'text', default: 'Disk usage' },
      showValue: { type: 'boolean', default: true },
    },
  },
  {
    name: 'Tag',
    category: 'Data Display',
    description: 'Interactive tag/chip with optional remove button.',
    component: Tag,
    props: {
      children: { type: 'children', default: 'React' },
      color: { type: 'select', options: ['brand', 'success', 'warning', 'purple', 'neutral'], default: 'brand' },
      removable: { type: 'boolean', default: false },
    },
  },
  {
    name: 'Rating',
    category: 'Data Display',
    description: 'Star rating display or input.',
    component: Rating,
    props: {
      value: { type: 'number', default: 4, min: 0, max: 5 },
      max: { type: 'number', default: 5, min: 3, max: 10 },
      size: { type: 'select', options: ['sm', 'md', 'lg'], default: 'md' },
      readonly: { type: 'boolean', default: false },
    },
    wrapper: 'stateful',
  },
  {
    name: 'StatCard',
    category: 'Data Display',
    description: 'Compact metric card with trend indicator.',
    component: StatCard,
    props: {
      label: { type: 'text', default: 'Revenue' },
      value: { type: 'text', default: '$12,458' },
      change: { type: 'text', default: '+23%' },
      trend: { type: 'select', options: ['up', 'down', 'neutral'], default: 'up' },
    },
  },
  {
    name: 'Stat',
    category: 'Data Display',
    description: 'Inline metric display.',
    component: Stat,
    props: {
      label: { type: 'text', default: 'Revenue' },
      value: { type: 'text', default: '$48,295' },
      change: { type: 'text', default: '+23%' },
      trend: { type: 'select', options: ['up', 'down', 'neutral'], default: 'up' },
    },
  },
  {
    name: 'AnimatedCounter',
    category: 'Data Display',
    description: 'Number that animates from 0 to target on scroll.',
    component: AnimatedCounter,
    props: {
      value: { type: 'number', default: 12458, min: 0, max: 99999 },
      prefix: { type: 'text', default: '$' },
      suffix: { type: 'text', default: '' },
      decimals: { type: 'number', default: 0, min: 0, max: 2 },
    },
  },
  {
    name: 'CountdownTimer',
    category: 'Data Display',
    description: 'Countdown to a target date.',
    component: CountdownTimer,
    props: {},
    customRender: () => (
      <CountdownTimer targetDate={new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString()} />
    ),
  },
  {
    name: 'TruncatedText',
    category: 'Data Display',
    description: 'Text with "Show more / Show less" toggle.',
    component: TruncatedText,
    props: {
      text: { type: 'text', default: 'Startline is a complete React starter template for SaaS products. It includes 94 UI components, 23 template pages, feature-driven architecture with Jotai and jotai-tanstack-query, real API integration via Axios and DummyJSON, and comprehensive documentation.' },
      maxLength: { type: 'number', default: 100, min: 20, max: 500 },
    },
  },
  {
    name: 'TestimonialCard',
    category: 'Marketing',
    description: 'Testimonial with quote, avatar, and rating.',
    component: TestimonialCard,
    props: {
      quote: { type: 'text', default: 'This template saved us weeks of development.' },
      name: { type: 'text', default: 'Sarah Chen' },
      role: { type: 'text', default: 'CTO' },
      company: { type: 'text', default: 'Acme Inc' },
      rating: { type: 'number', default: 5, min: 0, max: 5 },
      avatarColor: { type: 'select', options: ['brand', 'purple', 'success', 'warning'], default: 'brand' },
    },
  },

  // ─── LAYOUT ───
  {
    name: 'Divider',
    category: 'Layout',
    description: 'Visual separator with optional label.',
    component: Divider,
    props: {
      label: { type: 'text', default: '' },
      orientation: { type: 'select', options: ['horizontal', 'vertical'], default: 'horizontal' },
    },
  },
  {
    name: 'Kbd',
    category: 'Layout',
    description: 'Keyboard shortcut display.',
    component: Kbd,
    props: {
      children: { type: 'children', default: '⌘K' },
    },
  },
  {
    name: 'CheckList',
    category: 'Data Display',
    description: 'Bulleted feature list with checkmarks.',
    component: CheckList,
    props: {
      columns: { type: 'select', options: ['1', '2'], default: '1' },
      size: { type: 'select', options: ['sm', 'md'], default: 'md' },
    },
    customRender: (props) => (
      <CheckList
        items={['Fast setup', 'No code required', '24/7 support', 'Free updates']}
        columns={Number(props.columns) as 1 | 2}
        size={props.size as 'sm' | 'md'}
      />
    ),
  },
  {
    name: 'ButtonGroup',
    category: 'Layout',
    description: 'Horizontal button group with alignment.',
    component: ButtonGroup,
    props: {
      align: { type: 'select', options: ['left', 'center', 'right'], default: 'left' },
    },
    customRender: (props) => (
      <ButtonGroup align={props.align as 'left'}>
        <Button variant="primary" size="sm">Save</Button>
        <Button variant="ghost" size="sm">Cancel</Button>
      </ButtonGroup>
    ),
  },
  {
    name: 'LinkArrow',
    category: 'Navigation',
    description: 'Text link with trailing arrow icon.',
    component: LinkArrow,
    props: {
      children: { type: 'children', default: 'Learn more' },
      href: { type: 'text', default: '#' },
    },
  },
  {
    name: 'StatsRow',
    category: 'Marketing',
    description: 'Horizontal row of stats.',
    component: StatsRow,
    props: {},
    customRender: () => (
      <StatsRow items={[{ value: '500+', label: 'Creators' }, { value: '99.9%', label: 'Uptime' }, { value: '50K+', label: 'Members' }]} />
    ),
  },
  {
    name: 'SocialProof',
    category: 'Marketing',
    description: 'Overlapping avatars + text.',
    component: SocialProof,
    props: {
      text: { type: 'text', default: '500+ people joined this week' },
      maxVisible: { type: 'number', default: 4, min: 2, max: 6 },
    },
    customRender: (props) => (
      <SocialProof
        avatars={[{ name: 'A' }, { name: 'B' }, { name: 'C' }, { name: 'D' }, { name: 'E' }]}
        text={props.text as string}
        maxVisible={props.maxVisible as number}
      />
    ),
  },

  // ─── CODE ───
  {
    name: 'InlineCode',
    category: 'Code',
    description: 'Inline code span.',
    component: InlineCode,
    props: {
      children: { type: 'children', default: 'npm install startline' },
    },
  },
  {
    name: 'CodeBlock',
    category: 'Code',
    description: 'Multi-line code block with copy button.',
    component: CodeBlock,
    props: {
      children: { type: 'children', default: 'const x = 42;\nconsole.log(x);' },
      language: { type: 'text', default: 'typescript' },
      title: { type: 'text', default: 'example.ts' },
      showCopy: { type: 'boolean', default: true },
    },
  },

  // ─── OVERLAYS & FEEDBACK (stateful) ───

  {
    name: 'Modal',
    category: 'Feedback',
    description: 'Dialog overlay with backdrop and close-on-escape.',
    component: Modal,
    props: {
      title: { type: 'text', default: 'Confirm action' },
      description: { type: 'text', default: 'This cannot be undone.' },
      size: { type: 'select', options: ['sm', 'md', 'lg'], default: 'md' },
      closable: { type: 'boolean', default: true },
    },
    customRender: function ModalPreview(props) {
      const [open, setOpen] = useState(false)
      return (
        <>
          <Button onClick={() => setOpen(true)}>Open Modal</Button>
          <Modal open={open} onClose={() => setOpen(false)} title={props.title as string} description={props.description as string} size={props.size as 'md'} closable={props.closable as boolean}
            footer={<><Button variant="ghost" size="sm" onClick={() => setOpen(false)}>Cancel</Button><Button variant="danger" size="sm" onClick={() => setOpen(false)}>Delete</Button></>}
          >
            <p className="text-sm text-secondary">Are you sure you want to proceed?</p>
          </Modal>
        </>
      )
    },
  },
  {
    name: 'ConfirmDialog',
    category: 'Feedback',
    description: 'Pre-composed "Are you sure?" confirmation dialog.',
    component: ConfirmDialog,
    props: {
      title: { type: 'text', default: 'Delete item?' },
      description: { type: 'text', default: 'This action cannot be undone.' },
      confirmLabel: { type: 'text', default: 'Delete' },
      variant: { type: 'select', options: ['danger', 'primary'], default: 'danger' },
    },
    customRender: function ConfirmPreview(props) {
      const [open, setOpen] = useState(false)
      return (
        <>
          <Button variant="danger" size="sm" onClick={() => setOpen(true)}>Delete item</Button>
          <ConfirmDialog open={open} onClose={() => setOpen(false)} onConfirm={() => setOpen(false)} title={props.title as string} description={props.description as string} confirmLabel={props.confirmLabel as string} variant={props.variant as 'danger'} />
        </>
      )
    },
  },
  {
    name: 'Drawer',
    category: 'Feedback',
    description: 'Slide-in side panel overlay.',
    component: Drawer,
    props: {
      title: { type: 'text', default: 'Filters' },
      side: { type: 'select', options: ['left', 'right'], default: 'right' },
      size: { type: 'select', options: ['sm', 'md', 'lg'], default: 'md' },
    },
    customRender: function DrawerPreview(props) {
      const [open, setOpen] = useState(false)
      return (
        <>
          <Button onClick={() => setOpen(true)}>Open Drawer</Button>
          <Drawer open={open} onClose={() => setOpen(false)} title={props.title as string} side={props.side as 'right'} size={props.size as 'md'}>
            <div className="space-y-4">
              <Input label="Search" placeholder="Type to filter..." />
              <Button size="sm" onClick={() => setOpen(false)}>Apply</Button>
            </div>
          </Drawer>
        </>
      )
    },
  },
  {
    name: 'CommandPalette',
    category: 'Feedback',
    description: 'Command palette with fuzzy search and keyboard navigation.',
    component: CommandPalette,
    props: {
      placeholder: { type: 'text', default: 'Type a command...' },
    },
    customRender: function CmdPreview(props) {
      const [open, setOpen] = useState(false)
      return (
        <>
          <Button onClick={() => setOpen(true)}>Open Command Palette</Button>
          <CommandPalette open={open} onClose={() => setOpen(false)} placeholder={props.placeholder as string} items={[
            { id: '1', label: 'Dashboard', group: 'Navigate', onSelect: () => setOpen(false) },
            { id: '2', label: 'Settings', group: 'Navigate', shortcut: '⌘,', onSelect: () => setOpen(false) },
            { id: '3', label: 'Create item', group: 'Actions', onSelect: () => setOpen(false) },
          ]} />
        </>
      )
    },
  },
  {
    name: 'DropdownMenu',
    category: 'Feedback',
    description: 'Dropdown menu for action lists.',
    component: DropdownMenu,
    props: {
      align: { type: 'select', options: ['left', 'right'], default: 'left' },
    },
    customRender: (props) => (
      <DropdownMenu
        trigger={<Button variant="secondary" size="sm">Actions ▾</Button>}
        align={props.align as 'left'}
        items={[
          { label: 'Edit' },
          { label: 'Duplicate' },
          { divider: true },
          { label: 'Delete', variant: 'danger' },
        ]}
      />
    ),
  },
  {
    name: 'Popover',
    category: 'Feedback',
    description: 'Rich interactive content in a floating panel.',
    component: Popover,
    props: {
      position: { type: 'select', options: ['top', 'bottom', 'left', 'right'], default: 'bottom' },
      align: { type: 'select', options: ['start', 'center', 'end'], default: 'start' },
    },
    customRender: (props) => (
      <Popover trigger={<Button variant="secondary" size="sm">Open Popover</Button>} position={props.position as 'bottom'} align={props.align as 'start'}>
        <div className="p-4 w-56">
          <h4 className="text-sm font-bold text-primary mb-1">Popover Content</h4>
          <p className="text-xs text-secondary">Interactive content goes here.</p>
        </div>
      </Popover>
    ),
  },
  {
    name: 'InlineEdit',
    category: 'Feedback',
    description: 'Click text to edit in place.',
    component: InlineEdit,
    props: {
      placeholder: { type: 'text', default: 'Click to edit' },
    },
    customRender: function InlineEditPreview(props) {
      const [val, setVal] = useState('Click me to edit this text')
      return <InlineEdit value={val} onSave={setVal} placeholder={props.placeholder as string} />
    },
  },

  // ─── COMPOSED / DATA ───

  {
    name: 'Accordion',
    category: 'Data Display',
    description: 'Collapsible sections with animated toggle.',
    component: Accordion,
    props: {
      multiple: { type: 'boolean', default: false },
    },
    customRender: (props) => (
      <Accordion multiple={props.multiple as boolean} items={[
        { title: 'What is Startline?', content: 'A complete React starter template with 94 components.' },
        { title: 'Is it customizable?', content: 'Yes — all tokens are in one CSS file.' },
        { title: 'Does it include dark mode?', content: 'Yes — 3 dark themes included.' },
      ]} />
    ),
  },
  {
    name: 'Tabs',
    category: 'Navigation',
    description: 'Tab navigation — horizontal or vertical.',
    component: Tabs,
    props: {
      vertical: { type: 'boolean', default: false },
      hoverActivate: { type: 'boolean', default: false },
    },
    customRender: (props) => (
      <Tabs vertical={props.vertical as boolean} hoverActivate={props.hoverActivate as boolean} tabs={[
        { label: 'Overview', content: <div className="p-4 text-sm text-secondary">Overview content.</div> },
        { label: 'Details', content: <div className="p-4 text-sm text-secondary">Details content.</div> },
        { label: 'Settings', content: <div className="p-4 text-sm text-secondary">Settings content.</div> },
      ]} />
    ),
  },
  {
    name: 'DataTable',
    category: 'Data Display',
    description: 'Config-driven data table with custom renderers.',
    component: DataTable,
    props: {},
    customRender: () => (
      <DataTable
        columns={[
          { key: 'name', header: 'Name', render: (r) => <span className="font-medium text-primary">{r.name as string}</span> },
          { key: 'email', header: 'Email' },
          { key: 'role', header: 'Role', render: (r) => <Badge color="brand" size="sm">{r.role as string}</Badge> },
        ]}
        data={[
          { name: 'John Doe', email: 'john@example.com', role: 'Admin' },
          { name: 'Sarah Chen', email: 'sarah@example.com', role: 'User' },
          { name: 'Mike Ross', email: 'mike@example.com', role: 'Moderator' },
        ]}
      />
    ),
  },
  {
    name: 'Timeline',
    category: 'Data Display',
    description: 'Vertical timeline for activity feeds.',
    component: Timeline,
    props: {},
    customRender: () => (
      <Timeline items={[
        { title: 'Project created', date: '2h ago', color: "brand" },
        { title: 'First member joined', description: 'Alex subscribed', date: '1d ago', color: 'success' },
        { title: 'Payment received', description: '$49.99', date: '3d ago', color: 'purple' },
      ]} />
    ),
  },
  {
    name: 'Skeleton',
    category: 'Data Display',
    description: 'Base skeleton block — compose with Tailwind classes for any shape.',
    component: Skeleton,
    props: {},
    customRender: () => (
      <div className="space-y-4 w-full max-w-sm">
        <div className="flex items-center gap-3">
          <Skeleton className="h-10 w-10 rounded-full flex-shrink-0" />
          <div className="flex-1 space-y-2">
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-3 w-1/2" />
          </div>
        </div>
        <Skeleton className="h-32 w-full rounded-(--radius-inner)" />
        <div className="space-y-2">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-5/6" />
          <Skeleton className="h-4 w-2/3" />
        </div>
      </div>
    ),
  },
  {
    name: 'SkeletonUser',
    category: 'Data Display',
    description: 'Skeleton for avatar + text rows.',
    component: SkeletonUser,
    props: {},
    customRender: () => (
      <div className="space-y-3 max-w-xs">
        <SkeletonUser />
        <SkeletonUser />
        <SkeletonUser />
      </div>
    ),
  },
  {
    name: 'SkeletonStat',
    category: 'Data Display',
    description: 'Skeleton for stat/metric cards.',
    component: SkeletonStat,
    props: {},
    customRender: () => (
      <div className="grid grid-cols-2 gap-3 max-w-md">
        <SkeletonStat />
        <SkeletonStat />
      </div>
    ),
  },
  {
    name: 'SkeletonCard',
    category: 'Data Display',
    description: 'Skeleton for cards with image, title, and text.',
    component: SkeletonCard,
    props: {},
  },
  {
    name: 'SkeletonText',
    category: 'Data Display',
    description: 'Skeleton for text blocks with varying line widths.',
    component: SkeletonText,
    props: {
      lines: { type: 'number', default: 3, min: 1, max: 8 },
    },
  },
  {
    name: 'SkeletonTable',
    category: 'Data Display',
    description: 'Skeleton for data tables with header and rows.',
    component: SkeletonTable,
    props: {
      rows: { type: 'number', default: 5, min: 1, max: 10 },
      cols: { type: 'number', default: 4, min: 2, max: 6 },
    },
  },
  {
    name: 'SkeletonDashboard',
    category: 'Data Display',
    description: 'Full dashboard skeleton — stats + chart + table.',
    component: SkeletonDashboard,
    props: {},
  },
  {
    name: 'SkeletonForm',
    category: 'Data Display',
    description: 'Skeleton for form layouts — labels + inputs.',
    component: SkeletonForm,
    props: {
      fields: { type: 'number', default: 4, min: 1, max: 8 },
    },
  },
  {
    name: 'EmptyState',
    category: 'Data Display',
    description: 'Placeholder for empty lists.',
    component: EmptyState,
    props: {
      title: { type: 'text', default: 'No results found' },
      description: { type: 'text', default: 'Try adjusting your filters.' },
    },
    customRender: (props) => (
      <EmptyState title={props.title as string} description={props.description as string} action={<Button variant="secondary" size="sm">Clear filters</Button>} />
    ),
  },
  {
    name: 'SuccessState',
    category: 'Data Display',
    description: 'Success / completion state.',
    component: SuccessState,
    props: {
      title: { type: 'text', default: 'Payment complete!' },
      description: { type: 'text', default: "You'll receive a confirmation email." },
    },
    customRender: (props) => (
      <SuccessState title={props.title as string} description={props.description as string} action={<Button size="sm">Go to dashboard</Button>} />
    ),
  },
  {
    name: 'FeatureCard',
    category: 'Marketing',
    description: 'Feature card with icon, title, and link.',
    component: FeatureCard,
    props: {
      title: { type: 'text', default: 'Membership' },
      description: { type: 'text', default: 'Create tiered memberships with custom perks.' },
      iconColor: { type: 'select', options: ['brand', 'success', 'warning', 'purple'], default: 'brand' },
      hover: { type: 'select', options: ['glow', 'lift', 'both'], default: 'glow' },
    },
    customRender: (props) => (
      <FeatureCard
        icon={<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--color-brand)" strokeWidth="2"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" /><circle cx="9" cy="7" r="4" /></svg>}
        title={props.title as string}
        description={props.description as string}
        iconColor={props.iconColor as 'brand'}
        hover={props.hover as 'glow'}
        link={{ label: 'Learn more', href: '#' }}
      />
    ),
  },
  {
    name: 'ChangelogEntry',
    category: 'Data Display',
    description: 'Release changelog entry with badge.',
    component: ChangelogEntry,
    props: {
      version: { type: 'text', default: '2.4.0' },
      date: { type: 'text', default: 'Mar 22, 2026' },
      title: { type: 'text', default: 'Playground' },
      type: { type: 'select', options: ['feature', 'fix', 'improvement', 'breaking'], default: 'feature' },
    },
    customRender: (props) => (
      <ChangelogEntry version={props.version as string} date={props.date as string} title={props.title as string} type={props.type as 'feature'}>
        Added interactive component playground with live prop controls.
      </ChangelogEntry>
    ),
  },
  {
    name: 'Callout',
    category: 'Data Display',
    description: 'Highlighted content block.',
    component: Callout,
    props: {
      children: { type: 'children', default: 'Pro tip: All tokens are in one CSS file.' },
      variant: { type: 'select', options: ['default', 'brand', 'warning', 'success'], default: 'brand' },
      icon: { type: 'text', default: '💡' },
    },
    customRender: (props) => (
      <Callout variant={props.variant as 'brand'} icon={props.icon ? <span>{props.icon as string}</span> : undefined}>
        {props.children as string}
      </Callout>
    ),
  },
  {
    name: 'DescriptionList',
    category: 'Data Display',
    description: 'Key-value pair list.',
    component: DescriptionList,
    props: {
      layout: { type: 'select', options: ['stacked', 'horizontal', 'grid'], default: 'horizontal' },
    },
    customRender: (props) => (
      <DescriptionList layout={props.layout as 'horizontal'} items={[
        { label: 'Name', value: 'John Doe' },
        { label: 'Email', value: 'john@example.com' },
        { label: 'Plan', value: 'Pro' },
      ]} />
    ),
  },
  {
    name: 'ComparisonTable',
    category: 'Marketing',
    description: 'Feature comparison grid with checkmarks.',
    component: ComparisonTable,
    props: {},
    customRender: () => (
      <ComparisonTable
        plans={[{ name: 'Free' }, { name: 'Pro', highlighted: true }, { name: 'Enterprise' }]}
        features={[
          { name: 'Members', values: ['10', 'Unlimited', 'Unlimited'] },
          { name: 'Analytics', values: [false, true, true] },
          { name: 'API access', values: [false, false, true] },
        ]}
      />
    ),
  },
  {
    name: 'PricingCard',
    category: 'Marketing',
    description: 'Pricing tier card with features and CTA.',
    component: PricingCard,
    props: {
      name: { type: 'text', default: 'Pro' },
      price: { type: 'text', default: '$29' },
      period: { type: 'text', default: '/month' },
      description: { type: 'text', default: 'For serious creators' },
      highlighted: { type: 'boolean', default: true },
      badge: { type: 'text', default: '⭐ Popular' },
      headerImage: { type: 'text', default: '' },
    },
    customRender: (props) => (
      <div className="max-w-xs">
        <PricingCard
          name={props.name as string}
          price={props.price as string}
          period={props.period as string}
          description={props.description as string}
          highlighted={props.highlighted as boolean}
          headerImage={(props.headerImage as string) || undefined}
          badge={(props.badge as string) || undefined}
          features={['Unlimited members', 'Advanced analytics', 'Priority support']}
        />
      </div>
    ),
  },

  // ─── LAYOUT ───

  {
    name: 'Container',
    category: 'Layout',
    description: 'Centered max-width wrapper.',
    component: Container,
    props: {
      size: { type: 'select', options: ['xs', 'sm', 'md', 'full'], default: 'md' },
    },
    customRender: (props) => (
      <Container size={props.size as 'md'} className="bg-brand-soft rounded-lg py-3 text-center">
        <span className="text-sm font-medium text-brand">Container size="{props.size as string}"</span>
      </Container>
    ),
  },
  {
    name: 'Grid',
    category: 'Layout',
    description: 'Responsive grid with column presets.',
    component: Grid,
    props: {
      cols: { type: 'select', options: ['1', '2', '3', '4'], default: '3' },
      gap: { type: 'select', options: ['sm', 'md', 'lg'], default: 'md' },
    },
    customRender: (props) => (
      <Grid cols={Number(props.cols) as 1 | 2 | 3 | 4} gap={props.gap as 'md'}>
        {[1, 2, 3].map((n) => (
          <div key={n} className="bg-brand-soft rounded-lg py-4 text-center text-sm font-medium text-brand">{n}</div>
        ))}
      </Grid>
    ),
  },
  {
    name: 'Stack',
    category: 'Layout',
    description: 'Flex stack with direction and gap.',
    component: Stack,
    props: {
      direction: { type: 'select', options: ['vertical', 'horizontal'], default: 'vertical' },
      gap: { type: 'select', options: ['xs', 'sm', 'md', 'lg', 'xl'], default: 'sm' },
    },
    customRender: (props) => (
      <Stack direction={props.direction as 'vertical'} gap={props.gap as 'sm'}>
        <div className="bg-brand-soft rounded px-3 py-2 text-sm text-brand">Item 1</div>
        <div className="bg-brand-soft rounded px-3 py-2 text-sm text-brand">Item 2</div>
        <div className="bg-brand-soft rounded px-3 py-2 text-sm text-brand">Item 3</div>
      </Stack>
    ),
  },
  {
    name: 'Center',
    category: 'Layout',
    description: 'Centers content on both axes.',
    component: Center,
    props: {},
    customRender: () => (
      <Center className="h-24 bg-(--color-bg-alt) rounded-lg border border-border">
        <span className="text-sm text-muted">Centered content</span>
      </Center>
    ),
  },
  {
    name: 'Wrap',
    category: 'Layout',
    description: 'Flex wrap with gap.',
    component: Wrap,
    props: {
      gap: { type: 'select', options: ['xs', 'sm', 'md', 'lg'], default: 'sm' },
    },
    customRender: (props) => (
      <Wrap gap={props.gap as 'sm'}>
        {['React', 'TypeScript', 'Tailwind', 'Vite', 'Jotai'].map((t) => (
          <Badge key={t} color="neutral" size="md">{t}</Badge>
        ))}
      </Wrap>
    ),
  },
  {
    name: 'SplitSection',
    category: 'Layout',
    description: 'Two-column content + visual layout.',
    component: SplitSection,
    props: {
      reversed: { type: 'boolean', default: false },
    },
    customRender: (props) => (
      <SplitSection
        reversed={props.reversed as boolean}
        left={<div className="bg-brand-soft rounded-lg p-6 text-center text-sm text-brand">Content side</div>}
        right={<div className="bg-purple/10 rounded-lg p-6 text-center text-sm text-purple">Visual side</div>}
      />
    ),
  },
  {
    name: 'AspectRatio',
    category: 'Layout',
    description: 'Container maintaining aspect ratio.',
    component: AspectRatio,
    props: {
      ratio: { type: 'select', options: ['16/9', '4/3', '1/1', '21/9'], default: '16/9' },
    },
    customRender: (props) => (
      <AspectRatio ratio={props.ratio as '16/9'}>
        <div className="w-full h-full bg-gradient-to-br from-brand/10 via-purple/10 to-brand/5 flex items-center justify-center">
          <span className="text-sm text-secondary">{props.ratio as string}</span>
        </div>
      </AspectRatio>
    ),
  },
  {
    name: 'ScrollArea',
    category: 'Layout',
    description: 'Scrollable container with styled scrollbar.',
    component: ScrollArea,
    props: {
      maxHeight: { type: 'text', default: '150px' },
    },
    customRender: (props) => (
      <ScrollArea maxHeight={props.maxHeight as string}>
        {Array.from({ length: 20 }).map((_, i) => (
          <div key={i} className="py-2 px-3 border-b border-border text-sm text-secondary">Item {i + 1}</div>
        ))}
      </ScrollArea>
    ),
  },
  {
    name: 'Collapsible',
    category: 'Layout',
    description: 'Single collapsible/disclosure section.',
    component: Collapsible,
    props: {
      defaultOpen: { type: 'boolean', default: false },
    },
    customRender: (props) => (
      <Card padding="md">
        <Collapsible defaultOpen={props.defaultOpen as boolean} trigger={<span className="text-sm font-semibold text-primary">Advanced settings</span>}>
          <div className="space-y-3 pt-2">
            <Input label="API Key" placeholder="sk-..." />
            <Toggle checked={false} onChange={() => {}} label="Debug mode" />
          </div>
        </Collapsible>
      </Card>
    ),
  },
  {
    name: 'Sticky',
    category: 'Layout',
    description: 'Sticky positioning wrapper.',
    component: Sticky,
    props: {
      top: { type: 'text', default: '24px' },
    },
    customRender: () => (
      <div className="text-sm text-secondary">Sticky wraps content and applies <code className="bg-(--color-bg-subtle) px-1 rounded">position: sticky</code>. See the showcase sidebar for a live example.</div>
    ),
  },
  {
    name: 'SectionHeader',
    category: 'Marketing',
    description: 'Title + subtitle pattern for sections.',
    component: SectionHeader,
    props: {
      title: { type: 'text', default: 'Features' },
      subtitle: { type: 'text', default: 'Everything you need to build.' },
      align: { type: 'select', options: ['center', 'left'], default: 'center' },
    },
  },
  {
    name: 'HeroSection',
    category: 'Marketing',
    description: 'Reusable hero with title, subtitle, and CTA.',
    component: HeroSection,
    props: {
      title: { type: 'text', default: 'Build something great' },
      subtitle: { type: 'text', default: 'Start your next project with Startline.' },
      align: { type: 'select', options: ['center', 'left'], default: 'center' },
    },
    customRender: (props) => (
      <HeroSection
        title={props.title as string}
        subtitle={props.subtitle as string}
        align={props.align as 'center'}
        actions={<Button size="md">Get started</Button>}
        className="py-10"
      />
    ),
  },
  {
    name: 'LogoCloud',
    category: 'Marketing',
    description: 'Static grid of logos.',
    component: LogoCloud,
    props: {
      label: { type: 'text', default: 'Trusted by' },
      cols: { type: 'select', options: ['3', '4', '5', '6'], default: '4' },
    },
    customRender: (props) => (
      <LogoCloud label={props.label as string} cols={Number(props.cols) as 3 | 4 | 5 | 6}>
        {['Acme', 'Globex', 'Initech', 'Umbrella'].map((name) => (
          <div key={name} className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-border flex items-center justify-center text-sm font-bold text-muted">{name[0]}</div>
            <span className="text-sm font-semibold text-muted">{name}</span>
          </div>
        ))}
      </LogoCloud>
    ),
  },
  {
    name: 'MarqueeStrip',
    category: 'Marketing',
    description: 'Infinite horizontal scroll strip.',
    component: MarqueeStrip,
    props: {
      label: { type: 'text', default: 'Trusted by creators' },
    },
    customRender: (props) => (
      <MarqueeStrip label={props.label as string}>
        {['Acme', 'Globex', 'Initech', 'Umbrella', 'Stark', 'Wayne'].map((name, i) => (
          <div key={i} className="flex-shrink-0 mx-8 text-sm font-semibold text-muted">{name}</div>
        ))}
      </MarqueeStrip>
    ),
  },
  {
    name: 'CookieBanner',
    category: 'Marketing',
    description: 'GDPR cookie consent banner.',
    component: CookieBanner,
    props: {},
    customRender: function CookiePreview() {
      const [show, setShow] = useState(false)
      return (
        <>
          <Button size="sm" onClick={() => setShow(true)}>Show Cookie Banner</Button>
          {show && <CookieBanner onAccept={() => setShow(false)} onDecline={() => setShow(false)} />}
        </>
      )
    },
  },
  {
    name: 'FileUpload',
    category: 'Forms',
    description: 'Drag-and-drop file upload zone.',
    component: FileUpload,
    props: {
      label: { type: 'text', default: 'Drop files here or click to browse' },
      hint: { type: 'text', default: 'PNG, JPG up to 5MB' },
      multiple: { type: 'boolean', default: false },
    },
  },

  // ─── COMPOUND LAYOUT ───

  {
    name: 'Sidebar',
    category: 'Navigation',
    description: 'Vertical sidebar navigation.',
    component: Sidebar,
    props: {
      collapsed: { type: 'boolean', default: false },
    },
    customRender: (props) => (
      <div className="h-[320px] border border-border rounded-lg overflow-hidden">
        <Sidebar
          collapsed={props.collapsed as boolean}
          header={<span className="text-sm font-bold text-primary">Startline</span>}
          groups={[
            { title: 'Main', items: [{ label: 'Dashboard', active: true }, { label: 'Analytics' }, { label: 'Members', badge: '3' }] },
            { title: 'Settings', items: [{ label: 'Profile' }, { label: 'Billing' }] },
          ]}
          footer={<div className="flex items-center gap-2"><Avatar name="John" size="sm" color="brand" />{!(props.collapsed) && <span className="text-xs text-secondary truncate">John Doe</span>}</div>}
        />
      </div>
    ),
  },
  {
    name: 'AppShell',
    category: 'Layout',
    description: 'Full dashboard layout — sidebar + header + content.',
    component: AppShell,
    props: {},
    customRender: () => (
      <div className="h-[300px] border border-border rounded-lg overflow-hidden">
        <AppShell
          sidebar={
            <Sidebar
              header={<span className="text-xs font-bold text-primary">App</span>}
              groups={[{ items: [{ label: 'Home', active: true }, { label: 'Settings' }] }]}
            />
          }
          header={<Breadcrumb items={[{ label: 'Home' }]} />}
        >
          <div className="flex items-center justify-center h-full text-sm text-muted">Main content area</div>
        </AppShell>
      </div>
    ),
  },

  // ─── INTERNAL PRIMITIVES & REMAINING ───

  {
    name: 'Portal',
    category: 'Primitives',
    description: 'Renders children into document.body via React portal.',
    component: Portal,
    props: {},
    customRender: () => (
      <div className="text-sm text-secondary">Portal renders its children into <code className="bg-(--color-bg-subtle) px-1 rounded">document.body</code>. Used internally by Modal, Drawer, CommandPalette. Use directly for custom overlay patterns.</div>
    ),
  },
  {
    name: 'Overlay',
    category: 'Primitives',
    description: 'Backdrop overlay primitive with blur.',
    component: Overlay,
    props: {
      blur: { type: 'boolean', default: true },
    },
    customRender: function OverlayPreview(props) {
      const [show, setShow] = useState(false)
      return (
        <>
          <Button size="sm" onClick={() => setShow(true)}>Show Overlay (click to dismiss)</Button>
          {show && (
            <div className="fixed inset-0 z-(--z-overlay)">
              <Overlay visible={true} onClick={() => setShow(false)} blur={props.blur as boolean} />
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="bg-(--color-bg) rounded-(--radius-card) shadow-(--shadow-xl) p-6 pointer-events-auto">
                  <p className="text-sm text-primary font-medium mb-2">Overlay is active</p>
                  <Button size="sm" onClick={() => setShow(false)}>Dismiss</Button>
                </div>
              </div>
            </div>
          )}
        </>
      )
    },
  },
  {
    name: 'VisuallyHidden',
    category: 'Primitives',
    description: 'Hides content visually but keeps it for screen readers.',
    component: VisuallyHidden,
    props: {},
    customRender: () => (
      <div className="flex items-center gap-4">
        <button className="w-8 h-8 rounded-lg bg-(--color-bg-subtle) flex items-center justify-center text-secondary hover:text-primary">
          <VisuallyHidden>Close dialog</VisuallyHidden>✕
        </button>
        <span className="text-sm text-muted">Button has hidden "Close dialog" text for screen readers</span>
      </div>
    ),
  },
  {
    name: 'AnchorNav',
    category: 'Navigation',
    description: 'Scrollspy sidebar that highlights active section.',
    component: AnchorNav,
    props: {},
    customRender: () => (
      <div className="text-sm text-secondary">AnchorNav uses IntersectionObserver to track which section is visible and highlights the corresponding link. See the Architecture page sidebar for a live example.</div>
    ),
  },
  {
    name: 'NavLink',
    category: 'Navigation',
    description: 'Route-aware link that highlights when active (React Router).',
    component: NavLink,
    props: {},
    customRender: () => (
      <div className="space-y-1 w-48">
        <NavLink to="/playground">Playground (active)</NavLink>
        <NavLink to="/showcase">Showcase</NavLink>
        <NavLink to="/admin" badge="3">Dashboard</NavLink>
      </div>
    ),
  },
  {
    name: 'Table',
    category: 'Data Display',
    description: 'Composable table primitives (Header, Body, Row, Head, Cell).',
    component: Table,
    props: {},
    customRender: () => (
      <Table>
        <TableHeader>
          <TableRow><TableHead>Name</TableHead><TableHead>Email</TableHead><TableHead>Role</TableHead></TableRow>
        </TableHeader>
        <TableBody>
          <TableRow><TableCell className="font-medium text-primary">John</TableCell><TableCell>john@test.com</TableCell><TableCell><Badge color="brand" size="sm">Admin</Badge></TableCell></TableRow>
          <TableRow><TableCell className="font-medium text-primary">Sarah</TableCell><TableCell>sarah@test.com</TableCell><TableCell><Badge color="neutral" size="sm">User</Badge></TableCell></TableRow>
        </TableBody>
      </Table>
    ),
  },
  {
    name: 'SectionWrapper',
    category: 'Layout',
    description: 'Full-width section with alt background and scroll animation.',
    component: SectionWrapper,
    props: {
      alt: { type: 'boolean', default: true },
      spacing: { type: 'select', options: ['sm', 'md', 'lg'], default: 'sm' },
    },
    customRender: (props) => (
      <SectionWrapper alt={props.alt as boolean} spacing={props.spacing as 'sm'}>
        <div className="text-center text-sm text-secondary">Section wrapper content — use for page sections with alternating backgrounds.</div>
      </SectionWrapper>
    ),
  },
  {
    name: 'Toast',
    category: 'Feedback',
    description: 'Transient notification via useToast() hook.',
    component: Spinner,
    props: {
      variant: { type: 'select', options: ['success', 'error', 'warning', 'info'], default: 'success' },
      message: { type: 'text', default: 'Changes saved!' },
    },
    customRender: function ToastPreview(props) {
      // eslint-disable-next-line react-hooks/rules-of-hooks
      const { toast: showToast } = useToast()
      return (
        <Button size="sm" onClick={() => showToast(props.message as string, props.variant as 'success')}>
          Trigger Toast
        </Button>
      )
    },
  },
  {
    name: 'ThemeSwitcher',
    category: 'Layout',
    description: 'Floating theme switcher panel (bottom-right corner).',
    component: ThemeSwitcher,
    props: {},
    customRender: () => (
      <div className="text-sm text-secondary">The ThemeSwitcher is the floating button in the bottom-right corner of every page. Click it to switch between 10 themes. It persists your choice to localStorage.</div>
    ),
  },
]
