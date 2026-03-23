// ─── Theme Definitions ───
// Each theme overrides color tokens from index.css.
// Non-color tokens (spacing, radius, shadows, typography) stay consistent.
//
// To add a theme: add an entry here and a [data-theme="name"] block in themes.css.

export interface ThemeDefinition {
  id: string
  name: string
  description: string
  colors: {
    brand: string
    brandHover: string
    brandSoft: string
    brandRing: string
    primary: string
    secondary: string
    muted: string
    bg: string
    bgAlt: string
    bgSubtle: string
    border: string
    borderStrong: string
  }
  /** Whether this is a dark theme */
  dark?: boolean
}

export const themes: ThemeDefinition[] = [
  {
    id: 'default',
    name: 'Ocean Blue',
    description: 'The default Startline theme — clean, professional, blue accents',
    colors: {
      brand: '#00AEEF',
      brandHover: '#0098d4',
      brandSoft: '#e6f7fd',
      brandRing: 'rgba(0, 174, 239, 0.18)',
      primary: '#0f1729',
      secondary: '#475569',
      muted: '#94a3b8',
      bg: '#ffffff',
      bgAlt: '#f8fafc',
      bgSubtle: '#f1f5f9',
      border: '#e2e8f0',
      borderStrong: '#cbd5e1',
    },
  },
  {
    id: 'emerald',
    name: 'Emerald',
    description: 'Fresh green tones — health, finance, sustainability',
    colors: {
      brand: '#10b981',
      brandHover: '#059669',
      brandSoft: '#d1fae5',
      brandRing: 'rgba(16, 185, 129, 0.18)',
      primary: '#064e3b',
      secondary: '#475569',
      muted: '#94a3b8',
      bg: '#ffffff',
      bgAlt: '#f0fdf4',
      bgSubtle: '#ecfdf5',
      border: '#d1fae5',
      borderStrong: '#a7f3d0',
    },
  },
  {
    id: 'violet',
    name: 'Violet',
    description: 'Rich purple — creative tools, design, premium brands',
    colors: {
      brand: '#8b5cf6',
      brandHover: '#7c3aed',
      brandSoft: '#ede9fe',
      brandRing: 'rgba(139, 92, 246, 0.18)',
      primary: '#1e1b4b',
      secondary: '#475569',
      muted: '#94a3b8',
      bg: '#ffffff',
      bgAlt: '#faf5ff',
      bgSubtle: '#f5f3ff',
      border: '#e9d5ff',
      borderStrong: '#c4b5fd',
    },
  },
  {
    id: 'rose',
    name: 'Rose',
    description: 'Warm pink — social platforms, lifestyle, fashion',
    colors: {
      brand: '#f43f5e',
      brandHover: '#e11d48',
      brandSoft: '#ffe4e6',
      brandRing: 'rgba(244, 63, 94, 0.18)',
      primary: '#1c1917',
      secondary: '#57534e',
      muted: '#a8a29e',
      bg: '#ffffff',
      bgAlt: '#fff1f2',
      bgSubtle: '#fef2f2',
      border: '#fecdd3',
      borderStrong: '#fda4af',
    },
  },
  {
    id: 'amber',
    name: 'Amber',
    description: 'Warm gold — marketplaces, food, hospitality',
    colors: {
      brand: '#f59e0b',
      brandHover: '#d97706',
      brandSoft: '#fef3c7',
      brandRing: 'rgba(245, 158, 11, 0.18)',
      primary: '#1c1917',
      secondary: '#57534e',
      muted: '#a8a29e',
      bg: '#ffffff',
      bgAlt: '#fffbeb',
      bgSubtle: '#fef9c3',
      border: '#fde68a',
      borderStrong: '#fcd34d',
    },
  },
  {
    id: 'slate',
    name: 'Slate',
    description: 'Neutral monochrome — enterprise, professional tools',
    colors: {
      brand: '#475569',
      brandHover: '#334155',
      brandSoft: '#f1f5f9',
      brandRing: 'rgba(71, 85, 105, 0.18)',
      primary: '#0f172a',
      secondary: '#475569',
      muted: '#94a3b8',
      bg: '#ffffff',
      bgAlt: '#f8fafc',
      bgSubtle: '#f1f5f9',
      border: '#e2e8f0',
      borderStrong: '#cbd5e1',
    },
  },
  {
    id: 'teal',
    name: 'Teal',
    description: 'Cool cyan-green — analytics, dashboards, data tools',
    colors: {
      brand: '#14b8a6',
      brandHover: '#0d9488',
      brandSoft: '#ccfbf1',
      brandRing: 'rgba(20, 184, 166, 0.18)',
      primary: '#0f172a',
      secondary: '#475569',
      muted: '#94a3b8',
      bg: '#ffffff',
      bgAlt: '#f0fdfa',
      bgSubtle: '#f0fdfa',
      border: '#99f6e4',
      borderStrong: '#5eead4',
    },
  },
  {
    id: 'midnight',
    name: 'Midnight',
    description: 'Dark mode — reduced eye strain, modern aesthetic',
    dark: true,
    colors: {
      brand: '#60a5fa',
      brandHover: '#3b82f6',
      brandSoft: 'rgba(96, 165, 250, 0.12)',
      brandRing: 'rgba(96, 165, 250, 0.25)',
      primary: '#f1f5f9',
      secondary: '#94a3b8',
      muted: '#64748b',
      bg: '#0f172a',
      bgAlt: '#1e293b',
      bgSubtle: '#1e293b',
      border: '#334155',
      borderStrong: '#475569',
    },
  },
  {
    id: 'noir',
    name: 'Noir',
    description: 'Pure black dark mode — OLED-friendly, high contrast',
    dark: true,
    colors: {
      brand: '#a78bfa',
      brandHover: '#8b5cf6',
      brandSoft: 'rgba(167, 139, 250, 0.1)',
      brandRing: 'rgba(167, 139, 250, 0.25)',
      primary: '#fafafa',
      secondary: '#a1a1aa',
      muted: '#71717a',
      bg: '#09090b',
      bgAlt: '#18181b',
      bgSubtle: '#18181b',
      border: '#27272a',
      borderStrong: '#3f3f46',
    },
  },
  {
    id: 'sunset',
    name: 'Sunset',
    description: 'Dark with warm orange — creative, entertainment, gaming',
    dark: true,
    colors: {
      brand: '#fb923c',
      brandHover: '#f97316',
      brandSoft: 'rgba(251, 146, 60, 0.12)',
      brandRing: 'rgba(251, 146, 60, 0.25)',
      primary: '#fafaf9',
      secondary: '#a8a29e',
      muted: '#78716c',
      bg: '#1c1917',
      bgAlt: '#292524',
      bgSubtle: '#292524',
      border: '#44403c',
      borderStrong: '#57534e',
    },
  },
]
