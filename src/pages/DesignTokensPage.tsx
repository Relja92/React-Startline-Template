import { useState, useMemo, useEffect } from 'react'
import { Container, Card, Kbd, CopyButton, Tabs } from '@/components/ui'

// ═══════════════════════════════════════════════════════════
// TOKEN STATE
// ═══════════════════════════════════════════════════════════

interface Tokens {
  brand: string; brandHover: string; brandSoft: string
  success: string; warning: string; error: string; purple: string
  primary: string; secondary: string; muted: string
  bg: string; bgAlt: string; bgSubtle: string
  border: string; borderStrong: string
  baseSize: number
  density: 'compact' | 'default' | 'spacious'
  sectionPadding: number; cardPadding: number; pageGutter: number
  container: number; navbar: number; sidebar: number
  radiusScale: 'sharp' | 'default' | 'rounded'
  shadowIntensity: 'subtle' | 'default' | 'strong'
  motionSpeed: 'instant' | 'fast' | 'default' | 'slow'
}

const defaults: Tokens = {
  brand: '#00AEEF', brandHover: '#0098d4', brandSoft: '#e6f7fd',
  success: '#16a34a', warning: '#f59e0b', error: '#ef4444', purple: '#8b5cf6',
  primary: '#0f1729', secondary: '#475569', muted: '#94a3b8',
  bg: '#ffffff', bgAlt: '#f8fafc', bgSubtle: '#f1f5f9',
  border: '#e2e8f0', borderStrong: '#cbd5e1',
  baseSize: 15.5,
  density: 'default', sectionPadding: 80, cardPadding: 24, pageGutter: 28,
  container: 1180, navbar: 72, sidebar: 220,
  radiusScale: 'default', shadowIntensity: 'default', motionSpeed: 'default',
}

const presets: { name: string; t: Partial<Tokens> }[] = [
  { name: 'Default', t: {} },
  { name: 'Emerald', t: { brand: '#10b981', brandHover: '#059669', brandSoft: '#d1fae5', bgAlt: '#f0fdf4', bgSubtle: '#ecfdf5', border: '#d1fae5', borderStrong: '#a7f3d0' } },
  { name: 'Violet', t: { brand: '#8b5cf6', brandHover: '#7c3aed', brandSoft: '#ede9fe', primary: '#1e1b4b', bgAlt: '#faf5ff', bgSubtle: '#f5f3ff', border: '#e9d5ff', borderStrong: '#c4b5fd' } },
  { name: 'Rose', t: { brand: '#f43f5e', brandHover: '#e11d48', brandSoft: '#ffe4e6', primary: '#1c1917', secondary: '#57534e', muted: '#a8a29e', bgAlt: '#fff1f2', border: '#fecdd3', borderStrong: '#fda4af' } },
  { name: 'Amber', t: { brand: '#f59e0b', brandHover: '#d97706', brandSoft: '#fef3c7', bgAlt: '#fffbeb', border: '#fde68a', borderStrong: '#fcd34d' } },
  { name: 'Midnight', t: { brand: '#60a5fa', brandHover: '#3b82f6', brandSoft: 'rgba(96,165,250,0.12)', primary: '#f1f5f9', secondary: '#94a3b8', muted: '#64748b', bg: '#0f172a', bgAlt: '#1e293b', bgSubtle: '#1e293b', border: '#334155', borderStrong: '#475569' } },
  { name: 'Noir', t: { brand: '#a78bfa', brandHover: '#8b5cf6', brandSoft: 'rgba(167,139,250,0.1)', primary: '#fafafa', secondary: '#a1a1aa', muted: '#71717a', bg: '#09090b', bgAlt: '#18181b', bgSubtle: '#18181b', border: '#27272a', borderStrong: '#3f3f46' } },
  { name: 'Compact', t: { density: 'compact', sectionPadding: 48, cardPadding: 16, baseSize: 14, navbar: 56 } },
  { name: 'Spacious', t: { density: 'spacious', sectionPadding: 96, cardPadding: 32, baseSize: 16, navbar: 80 } },
  { name: 'Sharp', t: { radiusScale: 'sharp' } },
  { name: 'Rounded', t: { radiusScale: 'rounded' } },
]

// ═══════════════════════════════════════════════════════════
// DERIVED VALUES
// ═══════════════════════════════════════════════════════════

function radii(s: Tokens['radiusScale']) {
  const m = { sharp: [0,2,3,4,4,4,6,6,8,10,12], default: [0,4,6,8,8,10,12,14,16,20,100], rounded: [0,6,8,12,12,14,16,20,24,28,100] }
  const v = m[s]; return { none:v[0],sm:v[1],def:v[2],md:v[3],badge:v[4],innerSm:v[5],inner:v[6],card:v[7],cardLg:v[8],xl:v[9],pill:v[10] }
}
function shadow(i: Tokens['shadowIntensity']) {
  const o = i==='subtle'?0.03:i==='strong'?0.12:0.07; const f=(n:number)=>(n*o/0.07).toFixed(3)
  return { xs:`0 1px 2px rgba(0,0,0,${f(0.05)})`, sm:`0 1px 3px rgba(0,0,0,${f(0.08)}),0 1px 2px rgba(0,0,0,${f(0.04)})`, def:`0 4px 6px -1px rgba(0,0,0,${f(0.07)}),0 2px 4px -2px rgba(0,0,0,${f(0.05)})`, md:`0 6px 12px -2px rgba(0,0,0,${f(0.08)}),0 3px 6px -3px rgba(0,0,0,${f(0.05)})`, lg:`0 10px 25px -3px rgba(0,0,0,${f(0.08)}),0 4px 10px -4px rgba(0,0,0,${f(0.04)})`, xl:`0 20px 40px -4px rgba(0,0,0,${f(0.1)}),0 8px 16px -6px rgba(0,0,0,${f(0.05)})`, xxl:`0 25px 50px -12px rgba(0,0,0,${f(0.2)})`, inner:`inset 0 2px 4px rgba(0,0,0,${f(0.05)})` }
}
function dur(s: Tokens['motionSpeed']) { const m={instant:[50,80,120,200],fast:[100,150,200,350],default:[150,200,300,500],slow:[200,300,500,800]}; return m[s] }
function spM(d: Tokens['density']) { return d==='compact'?0.8:d==='spacious'?1.2:1 }
function fs(b: number) {
  const r = b / 15.5
  const s = (v: number) => (v * r).toFixed(1)
  return {
    display: Math.round(60 * r), displayM: Math.round(40 * r),
    h1: Math.round(36 * r), h1M: Math.round(32 * r),
    h2: Math.round(32 * r), h2M: Math.round(26 * r),
    h3: Math.round(22 * r),
    lg: s(18), md: s(17), base: b.toFixed(1),
    sm: s(14), xs: s(13.5), caption: s(13),
    tag: s(12), micro: s(11), nano: s(10),
  }
}

// ═══════════════════════════════════════════════════════════
// CSS GENERATORS
// ═══════════════════════════════════════════════════════════

function genFullCSS(t: Tokens): string {
  const r = radii(t.radiusScale), sh = shadow(t.shadowIntensity)
  const d = dur(t.motionSpeed), m = spM(t.density)
  const sp = (v: number) => Math.round(v * m), f = fs(t.baseSize)

  return `@theme {

  /* ═══════════════════════════════════════════
     GENERAL DESIGN TOKENS
     Customize these for any project.
     ═══════════════════════════════════════════ */

  /* ─── Colors ─── */

  /* Brand accent — buttons, links, focus rings, active states */
  --color-brand: ${t.brand};
  --color-brand-hover: ${t.brandHover};
  --color-brand-soft: ${t.brandSoft};
  --color-brand-ring: ${t.brand}2e;

  /* Semantic */
  --color-success: ${t.success};
  --color-success-soft: ${t.success}1a;
  --color-warning: ${t.warning};
  --color-warning-soft: ${t.warning}1a;
  --color-error: ${t.error};
  --color-error-soft: ${t.error}1a;
  --color-purple: ${t.purple};
  --color-purple-soft: ${t.purple}1a;

  /* Text */
  --color-primary: ${t.primary};
  --color-secondary: ${t.secondary};
  --color-muted: ${t.muted};
  --color-disabled: ${t.borderStrong};

  /* Surfaces */
  --color-bg: ${t.bg};
  --color-bg-alt: ${t.bgAlt};
  --color-bg-subtle: ${t.bgSubtle};
  --color-bg-input: ${t.bg};
  --color-bg-hover: ${t.bgSubtle};
  --color-bg-active: ${t.border};

  /* Borders */
  --color-border: ${t.border};
  --color-border-strong: ${t.borderStrong};
  --color-border-focus: ${t.brand};

  /* ─── Typography ─── */

  --font-sans: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  --font-mono: ui-monospace, 'Cascadia Code', 'Fira Code', Consolas, monospace;

  /* Font scale — all sizes derived from base (${t.baseSize}px) */
  --font-size-display: ${f.display}px;
  --font-size-display-mobile: ${f.displayM}px;
  --font-size-h1: ${f.h1}px;
  --font-size-h1-mobile: ${f.h1M}px;
  --font-size-h2: ${f.h2}px;
  --font-size-h2-mobile: ${f.h2M}px;
  --font-size-h3: ${f.h3}px;
  --font-size-lg: ${f.lg}px;
  --font-size-md: ${f.md}px;
  --font-size-base: ${f.base}px;
  --font-size-sm: ${f.sm}px;
  --font-size-xs: ${f.xs}px;
  --font-size-caption: ${f.caption}px;
  --font-size-tag: ${f.tag}px;
  --font-size-micro: ${f.micro}px;

  --tracking-label: 1.2px;

  /* ─── Spacing ─── */

  /* Scale — affected by density (${t.density}) */
  --space-2: ${sp(8)}px;
  --space-2-5: ${sp(10)}px;
  --space-3: ${sp(12)}px;
  --space-4: ${sp(16)}px;
  --space-5: ${sp(20)}px;
  --space-6: ${sp(24)}px;
  --space-7: ${sp(28)}px;
  --space-8: ${sp(32)}px;
  --space-10: ${sp(40)}px;
  --space-12: ${sp(48)}px;

  /* Semantic */
  --space-section-y: ${t.sectionPadding}px;
  --space-section-y-lg: ${Math.round(t.sectionPadding * 1.2)}px;
  --space-section-gap: ${Math.round(t.sectionPadding * 0.7)}px;
  --space-card-padding: ${t.cardPadding}px;
  --space-card-padding-lg: ${Math.round(t.cardPadding * 1.67)}px;
  --space-input-x: ${sp(16)}px;
  --space-input-y: ${sp(10)}px;
  --space-page-x: ${t.pageGutter}px;

  /* ─── Sizing ─── */

  --size-container: ${t.container}px;
  --size-container-sm: ${Math.round(t.container * 0.68)}px;
  --size-container-xs: ${Math.round(t.container * 0.59)}px;
  --size-navbar: ${t.navbar}px;
  --size-navbar-scrolled: ${t.navbar - 12}px;
  --size-sidebar: ${t.sidebar - 20}px;
  --size-sidebar-tabs: ${t.sidebar}px;

  /* ─── Border Radius ─── */

  --radius-none: ${r.none}px;
  --radius-sm: ${r.sm}px;
  --radius-default: ${r.def}px;
  --radius-md: ${r.md}px;
  --radius-inner-sm: ${r.innerSm}px;
  --radius-inner: ${r.inner}px;
  --radius-card: ${r.card}px;
  --radius-card-lg: ${r.cardLg}px;
  --radius-xl: ${r.xl}px;
  --radius-pill: ${r.pill}px;
  --radius-full: 9999px;

  /* ─── Shadows ─── */

  --shadow-xs: ${sh.xs};
  --shadow-sm: ${sh.sm};
  --shadow-default: ${sh.def};
  --shadow-md: ${sh.md};
  --shadow-lg: ${sh.lg};
  --shadow-xl: ${sh.xl};
  --shadow-2xl: ${sh.xxl};
  --shadow-inner: ${sh.inner};
  --shadow-btn: 0 2px 8px ${t.brand}40;
  --shadow-btn-hover: 0 4px 16px ${t.brand}4d;
  --shadow-card-hover: 0 4px 20px ${t.brand}1f;
  --shadow-focus-ring: 0 0 0 3px ${t.brand}2e;

  /* ─── Z-Index ─── */

  --z-base: 0;
  --z-dropdown: 50;
  --z-sticky: 60;
  --z-overlay: 70;
  --z-modal: 100;
  --z-toast: 110;
  --z-max: 999;

  /* ─── Transitions ─── */

  --duration-fast: ${d[0]}ms;
  --duration-default: ${d[1]}ms;
  --duration-moderate: ${d[2]}ms;
  --duration-slow: ${d[3]}ms;
  --ease-default: cubic-bezier(0.4, 0, 0.2, 1);
  --ease-in: cubic-bezier(0.4, 0, 1, 1);
  --ease-out: cubic-bezier(0, 0, 0.2, 1);
  --ease-spring: cubic-bezier(0.16, 1, 0.3, 1);

  /* ─── Opacity ─── */

  --opacity-disabled: 0.5;
  --opacity-hover: 0.8;
  --opacity-muted: 0.6;
  --opacity-placeholder: 0.5;

  /* ═══════════════════════════════════════════
     PROJECT-SPECIFIC TOKENS
     Add your own tokens below. Examples:

     --font-size-hero: 60px;
     --font-size-price: 28px;
     --font-size-logo: 19px;
     --size-icon-lg: 48px;
     --size-avatar-md: 32px;
     --color-dot-red: #ff5f57;
     ═══════════════════════════════════════════ */
}`
}

function genThemeCSS(name: string, t: Tokens): string {
  const lines: string[] = []
  const d = defaults
  if (t.brand!==d.brand) { lines.push(`  --color-brand: ${t.brand};`,`  --color-brand-hover: ${t.brandHover};`,`  --color-brand-soft: ${t.brandSoft};`,`  --color-brand-ring: ${t.brand}2e;`,`  --color-border-focus: ${t.brand};`,`  --shadow-btn: 0 2px 8px ${t.brand}40;`,`  --shadow-btn-hover: 0 4px 16px ${t.brand}4d;`,`  --shadow-card-hover: 0 4px 20px ${t.brand}1f;`,`  --shadow-focus-ring: 0 0 0 3px ${t.brand}2e;`) }
  if (t.primary!==d.primary) lines.push(`  --color-primary: ${t.primary};`)
  if (t.secondary!==d.secondary) lines.push(`  --color-secondary: ${t.secondary};`)
  if (t.muted!==d.muted) lines.push(`  --color-muted: ${t.muted};`)
  if (t.bg!==d.bg) lines.push(`  --color-bg: ${t.bg};`,`  --color-bg-input: ${t.bg};`)
  if (t.bgAlt!==d.bgAlt) lines.push(`  --color-bg-alt: ${t.bgAlt};`)
  if (t.bgSubtle!==d.bgSubtle) lines.push(`  --color-bg-subtle: ${t.bgSubtle};`,`  --color-bg-hover: ${t.bgSubtle};`)
  if (t.border!==d.border) lines.push(`  --color-border: ${t.border};`,`  --color-bg-active: ${t.border};`)
  if (t.borderStrong!==d.borderStrong) lines.push(`  --color-border-strong: ${t.borderStrong};`,`  --color-disabled: ${t.borderStrong};`)
  if (t.success!==d.success) lines.push(`  --color-success: ${t.success};`,`  --color-success-soft: ${t.success}1a;`)
  if (t.warning!==d.warning) lines.push(`  --color-warning: ${t.warning};`,`  --color-warning-soft: ${t.warning}1a;`)
  if (t.error!==d.error) lines.push(`  --color-error: ${t.error};`,`  --color-error-soft: ${t.error}1a;`)
  if (t.purple!==d.purple) lines.push(`  --color-purple: ${t.purple};`,`  --color-purple-soft: ${t.purple}1a;`)
  // Radius
  if (t.radiusScale!==d.radiusScale) { const r=radii(t.radiusScale); lines.push(`  --radius-sm: ${r.sm}px;`,`  --radius-default: ${r.def}px;`,`  --radius-inner: ${r.inner}px;`,`  --radius-card: ${r.card}px;`,`  --radius-card-lg: ${r.cardLg}px;`,`  --radius-pill: ${r.pill}px;`) }
  // Dark mode hint
  if (t.bg < '#333') lines.push(`  color-scheme: dark;`)

  if (lines.length===0) return '/* No changes from default — nothing to override */'
  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g,'-')
  return `/* Apply with: <html data-theme="${slug}"> */\n[data-theme="${slug}"] {\n${lines.join('\n')}\n}`
}

// ═══════════════════════════════════════════════════════════
// PREVIEW COMPONENT — Mini landing page
// ═══════════════════════════════════════════════════════════

function LivePreview({ t, fullscreen, onClose }: { t: Tokens; fullscreen?: boolean; onClose?: () => void }) {
  const r = radii(t.radiusScale)
  const sh = shadow(t.shadowIntensity)
  const f = fs(t.baseSize)
  const cp = t.cardPadding
  const sp = t.sectionPadding

  const cls = fullscreen ? 'fixed inset-0 z-[200] overflow-y-auto' : 'rounded-lg border border-border overflow-hidden max-h-[700px] overflow-y-auto'

  return (
    <div className={cls} style={{ background: t.bg, color: t.primary, fontFamily: "'Inter', sans-serif" }}>
      {/* Close button for fullscreen */}
      {fullscreen && (
        <button onClick={onClose} className="fixed top-4 right-4 z-[201] w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold" style={{ background: t.bgAlt, color: t.primary, border: `1px solid ${t.border}`, boxShadow: sh.lg }}>✕</button>
      )}

      {/* Navbar */}
      <div style={{ borderBottom: `1px solid ${t.border}`, padding: `0 ${t.pageGutter}px` }}>
        <div style={{ maxWidth: t.container, margin: '0 auto', height: t.navbar, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span style={{ fontSize: f.display * 0.32, fontWeight: 800, letterSpacing: '-0.5px' }}>Startline</span>
          <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
            <span style={{ fontSize: Number(f.sm), color: t.secondary }}>Features</span>
            <span style={{ fontSize: Number(f.sm), color: t.secondary }}>Pricing</span>
            <button style={{ background: t.brand, color: '#fff', padding: '8px 20px', borderRadius: r.pill, fontSize: Number(f.sm), fontWeight: 600, border: 'none', boxShadow: `0 2px 8px ${t.brand}40` }}>Get Started</button>
          </div>
        </div>
      </div>

      {/* Hero */}
      <div style={{ padding: `${sp}px ${t.pageGutter}px`, textAlign: 'center', maxWidth: t.container, margin: '0 auto' }}>
        <div style={{ display: 'inline-block', background: t.brandSoft, color: t.brand, padding: '6px 16px', borderRadius: r.pill, fontSize: Number(f.tag), fontWeight: 600, marginBottom: '24px' }}>✨ New Release</div>
        <h1 style={{ fontSize: f.display * 0.7, fontWeight: 800, letterSpacing: '-1.5px', lineHeight: 1.1, marginBottom: '16px' }}>Build and ship faster</h1>
        <p style={{ fontSize: Number(f.base), color: t.secondary, maxWidth: '500px', margin: '0 auto 32px', lineHeight: 1.6 }}>The complete design system for modern web applications. Customize everything from one place.</p>
        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
          <button style={{ background: t.brand, color: '#fff', padding: '14px 32px', borderRadius: r.pill, fontSize: Number(f.base), fontWeight: 600, border: 'none', boxShadow: `0 2px 8px ${t.brand}40` }}>Get started</button>
          <button style={{ background: t.bg, color: t.primary, padding: '14px 32px', borderRadius: r.pill, fontSize: Number(f.base), fontWeight: 600, border: `1.5px solid ${t.borderStrong}` }}>Learn more</button>
        </div>
      </div>

      {/* Stats */}
      <div style={{ background: t.bgAlt, padding: `${sp * 0.5}px ${t.pageGutter}px`, borderTop: `1px solid ${t.border}`, borderBottom: `1px solid ${t.border}` }}>
        <div style={{ maxWidth: t.container, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px' }}>
          {[{ l: 'Revenue', v: '$48,295', c: '+23%' }, { l: 'Members', v: '1,247', c: '+12%' }, { l: 'Rating', v: '4.9/5', c: '+0.3' }, { l: 'Uptime', v: '99.9%', c: '' }].map((s) => (
            <div key={s.l} style={{ background: t.bg, border: `1px solid ${t.border}`, borderRadius: r.inner, padding: cp * 0.6 }}>
              <div style={{ fontSize: Number(f.micro), color: t.muted, marginBottom: 4 }}>{s.l}</div>
              <div style={{ fontSize: Number(f.base) * 1.2, fontWeight: 700 }}>{s.v}</div>
              {s.c && <div style={{ fontSize: Number(f.micro), color: t.success, fontWeight: 500 }}>{s.c}</div>}
            </div>
          ))}
        </div>
      </div>

      {/* Feature cards */}
      <div style={{ padding: `${sp}px ${t.pageGutter}px`, maxWidth: t.container, margin: '0 auto' }}>
        <h2 style={{ fontSize: f.h2 * 0.8, fontWeight: 800, textAlign: 'center', letterSpacing: '-0.8px', marginBottom: '12px' }}>Everything you need</h2>
        <p style={{ textAlign: 'center', color: t.secondary, fontSize: Number(f.base), marginBottom: sp * 0.5, maxWidth: 480, marginLeft: 'auto', marginRight: 'auto' }}>Powerful tools designed for modern builders.</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px' }}>
          {[{ t: 'Components', d: '94 fully typed React components with design tokens.' }, { t: 'Themes', d: '10 built-in themes with live switching and dark mode.' }, { t: 'Architecture', d: 'Feature-driven with Jotai and real API integration.' }].map((c) => (
            <div key={c.t} style={{ border: `1px solid ${t.border}`, borderRadius: r.card, padding: cp }}>
              <div style={{ width: 40, height: 40, borderRadius: r.inner, background: t.brandSoft, marginBottom: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', color: t.brand, fontWeight: 700 }}>✦</div>
              <div style={{ fontWeight: 700, marginBottom: 8, fontSize: Number(f.base) }}>{c.t}</div>
              <div style={{ color: t.secondary, fontSize: Number(f.sm), lineHeight: 1.5 }}>{c.d}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Form section */}
      <div style={{ background: t.bgAlt, padding: `${sp}px ${t.pageGutter}px`, borderTop: `1px solid ${t.border}` }}>
        <div style={{ maxWidth: 480, margin: '0 auto' }}>
          <h2 style={{ fontSize: f.h3, fontWeight: 800, textAlign: 'center', letterSpacing: '-0.5px', marginBottom: '24px' }}>Get in touch</h2>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '12px' }}>
            <div>
              <label style={{ display: 'block', fontSize: Number(f.caption), fontWeight: 500, marginBottom: 6 }}>Name</label>
              <input placeholder="John Doe" style={{ width: '100%', padding: '10px 14px', border: `1px solid ${t.border}`, borderRadius: r.inner, background: t.bg, color: t.primary, fontSize: Number(f.base) * 0.9, outline: 'none', boxSizing: 'border-box' }} />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: Number(f.caption), fontWeight: 500, marginBottom: 6 }}>Email</label>
              <input placeholder="john@example.com" style={{ width: '100%', padding: '10px 14px', border: `1px solid ${t.border}`, borderRadius: r.inner, background: t.bg, color: t.primary, fontSize: Number(f.base) * 0.9, outline: 'none', boxSizing: 'border-box' }} />
            </div>
          </div>
          <div style={{ marginBottom: '16px' }}>
            <label style={{ display: 'block', fontSize: Number(f.caption), fontWeight: 500, marginBottom: 6 }}>Message</label>
            <textarea placeholder="Your message..." rows={3} style={{ width: '100%', padding: '10px 14px', border: `1px solid ${t.border}`, borderRadius: r.inner, background: t.bg, color: t.primary, fontSize: Number(f.base) * 0.9, outline: 'none', resize: 'vertical', boxSizing: 'border-box' }} />
          </div>
          <button style={{ width: '100%', background: t.brand, color: '#fff', padding: '12px', borderRadius: r.pill, fontSize: Number(f.base), fontWeight: 600, border: 'none', boxShadow: `0 2px 8px ${t.brand}40` }}>Send message</button>
        </div>
      </div>

      {/* Badges + tags showcase */}
      <div style={{ padding: `${sp * 0.6}px ${t.pageGutter}px`, maxWidth: t.container, margin: '0 auto' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'center', marginBottom: 24 }}>
          {[{ l: 'Brand', bg: t.brandSoft, c: t.brand }, { l: 'Success', bg: t.success + '1a', c: t.success }, { l: 'Warning', bg: t.warning + '1a', c: t.warning }, { l: 'Error', bg: t.error + '1a', c: t.error }, { l: 'Purple', bg: t.purple + '1a', c: t.purple }, { l: 'Neutral', bg: t.bgSubtle, c: t.secondary }].map((b) => (
            <span key={b.l} style={{ padding: '4px 12px', borderRadius: r.pill, background: b.bg, color: b.c, fontSize: Number(f.tag), fontWeight: 600 }}>{b.l}</span>
          ))}
        </div>
        {/* Progress bars */}
        <div style={{ maxWidth: 400, margin: '0 auto' }}>
          {[{ l: 'Storage', v: 67, c: t.brand }, { l: 'Bandwidth', v: 45, c: t.purple }, { l: 'API calls', v: 89, c: t.success }].map((p) => (
            <div key={p.l} style={{ marginBottom: 12 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: Number(f.sm), marginBottom: 4 }}>
                <span style={{ color: t.secondary }}>{p.l}</span>
                <span style={{ fontWeight: 600 }}>{p.v}%</span>
              </div>
              <div style={{ height: 6, background: t.bgSubtle, borderRadius: r.pill, overflow: 'hidden' }}>
                <div style={{ width: `${p.v}%`, height: '100%', background: p.c, borderRadius: r.pill }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Table */}
      <div style={{ padding: `0 ${t.pageGutter}px ${sp * 0.6}px`, maxWidth: t.container, margin: '0 auto' }}>
        <div style={{ border: `1px solid ${t.border}`, borderRadius: r.inner, overflow: 'hidden' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', padding: '10px 16px', background: t.bgAlt, borderBottom: `1px solid ${t.border}`, fontSize: Number(f.micro), fontWeight: 600, color: t.muted, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            <span>Name</span><span>Role</span><span>Status</span><span style={{ textAlign: 'right' }}>Revenue</span>
          </div>
          {[{ n: 'Alex Johnson', r: 'Admin', s: 'Active', v: '$2,499' }, { n: 'Sarah Chen', r: 'Editor', s: 'Active', v: '$1,899' }, { n: 'Mike Ross', r: 'Viewer', s: 'Pending', v: '$0' }].map((row, i) => (
            <div key={row.n} style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', padding: '12px 16px', borderBottom: i < 2 ? `1px solid ${t.border}` : 'none', fontSize: Number(f.caption), alignItems: 'center' }}>
              <span style={{ fontWeight: 500 }}>{row.n}</span>
              <span><span style={{ padding: '2px 8px', borderRadius: r.pill, background: row.r === 'Admin' ? t.warning + '1a' : row.r === 'Editor' ? t.purple + '1a' : t.bgSubtle, color: row.r === 'Admin' ? t.warning : row.r === 'Editor' ? t.purple : t.secondary, fontSize: Number(f.tag), fontWeight: 600 }}>{row.r}</span></span>
              <span><span style={{ padding: '2px 8px', borderRadius: r.pill, background: row.s === 'Active' ? t.success + '1a' : t.warning + '1a', color: row.s === 'Active' ? t.success : t.warning, fontSize: Number(f.tag), fontWeight: 600 }}>{row.s}</span></span>
              <span style={{ textAlign: 'right', fontWeight: 500 }}>{row.v}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div style={{ borderTop: `1px solid ${t.border}`, padding: `${sp * 0.4}px ${t.pageGutter}px`, background: t.bgAlt }}>
        <div style={{ maxWidth: t.container, margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontWeight: 800, fontSize: Number(f.base) }}>Startline</span>
          <span style={{ fontSize: Number(f.sm), color: t.muted }}>Design Token Preview</span>
        </div>
      </div>
    </div>
  )
}

// ═══════════════════════════════════════════════════════════
// CONTROLS
// ═══════════════════════════════════════════════════════════

function ColorCtrl({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  const isHex = /^#[0-9a-fA-F]{3,8}$/.test(value)
  return (
    <div className="flex items-center gap-2.5">
      {isHex ? <input type="color" value={value.slice(0,7)} onChange={(e) => onChange(e.target.value)} className="w-7 h-7 rounded border border-border cursor-pointer flex-shrink-0" /> : <div className="w-7 h-7 rounded border border-border flex-shrink-0" style={{ background: value }} />}
      <div className="flex-1 min-w-0">
        <div className="text-[10px] font-medium text-primary">{label}</div>
        <input value={value} onChange={(e) => onChange(e.target.value)} className="w-full bg-(--color-bg) border border-border rounded px-1.5 py-0.5 text-[11px] font-mono text-secondary outline-none focus:border-brand" />
      </div>
    </div>
  )
}
function SliderCtrl({ label, value, onChange, min, max, suffix }: { label: string; value: number; onChange: (v: number) => void; min: number; max: number; suffix: string }) {
  return (<div><div className="flex justify-between mb-0.5"><span className="text-[10px] font-medium text-primary">{label}</span><span className="text-[10px] font-mono text-muted">{value}{suffix}</span></div><input type="range" min={min} max={max} value={value} onChange={(e) => onChange(Number(e.target.value))} className="w-full accent-[var(--color-brand)] h-1.5" /></div>)
}
function SegCtrl({ label, value, options, onChange }: { label: string; value: string; options: { value: string; label: string }[]; onChange: (v: string) => void }) {
  return (<div><div className="text-[10px] font-medium text-primary mb-1">{label}</div><div className="flex gap-0.5">{options.map((o) => (<button key={o.value} onClick={() => onChange(o.value)} className={`flex-1 px-1.5 py-1 rounded text-[10px] font-medium transition-colors ${value===o.value?'bg-brand text-white':'bg-(--color-bg-subtle) text-secondary hover:bg-(--color-bg-hover)'}`}>{o.label}</button>))}</div></div>)
}

// ═══════════════════════════════════════════════════════════
// PAGE
// ═══════════════════════════════════════════════════════════

// ═══════════════════════════════════════════════════════════
// PERSISTENCE & SHARING
// ═══════════════════════════════════════════════════════════

const STORAGE_KEY = 'startline-design-tokens'

function saveToStorage(t: Tokens) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(t)) } catch { /* localStorage unavailable */ }
}

function loadFromStorage(): Tokens | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? { ...defaults, ...JSON.parse(raw) } : null
  } catch { return null }
}

function encodeToHash(t: Tokens): string {
  const diff: Record<string, unknown> = {}
  for (const key of Object.keys(t) as (keyof Tokens)[]) {
    if (t[key] !== defaults[key]) diff[key] = t[key]
  }
  if (Object.keys(diff).length === 0) return ''
  return '#tokens=' + encodeURIComponent(JSON.stringify(diff))
}

function decodeFromHash(): Partial<Tokens> | null {
  try {
    const hash = window.location.hash
    if (!hash.startsWith('#tokens=')) return null
    return JSON.parse(decodeURIComponent(hash.slice(8)))
  } catch { return null }
}

function downloadFile(content: string, filename: string) {
  const blob = new Blob([content], { type: 'text/css' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.click()
  URL.revokeObjectURL(url)
}

function genTokensJSON(t: Tokens): string {
  const r = radii(t.radiusScale), sh = shadow(t.shadowIntensity), d = dur(t.motionSpeed), f = fs(t.baseSize), m = spM(t.density), sp = (v: number) => Math.round(v * m)

  return JSON.stringify({
    colors: {
      brand: { base: t.brand, hover: t.brandHover, soft: t.brandSoft, ring: t.brand + '2e' },
      success: { base: t.success, soft: t.success + '1a' },
      warning: { base: t.warning, soft: t.warning + '1a' },
      error: { base: t.error, soft: t.error + '1a' },
      purple: { base: t.purple, soft: t.purple + '1a' },
      text: { primary: t.primary, secondary: t.secondary, muted: t.muted },
      surface: { bg: t.bg, bgAlt: t.bgAlt, bgSubtle: t.bgSubtle },
      border: { default: t.border, strong: t.borderStrong, focus: t.brand },
    },
    typography: {
      fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
      baseSize: t.baseSize,
      scale: { display: f.display, h1: f.h1, h2: f.h2, h3: f.h3, base: Number(f.base), sm: Number(f.sm), caption: Number(f.caption), tag: Number(f.tag), micro: Number(f.micro) },
    },
    spacing: {
      density: t.density,
      scale: { 1: sp(4), 2: sp(8), 3: sp(12), 4: sp(16), 6: sp(24), 8: sp(32), 12: sp(48), 16: sp(64), 20: sp(80) },
      sectionPadding: t.sectionPadding,
      cardPadding: t.cardPadding,
      pageGutter: t.pageGutter,
    },
    sizing: { container: t.container, navbar: t.navbar, sidebar: t.sidebar },
    radius: { scale: t.radiusScale, values: r },
    shadows: { intensity: t.shadowIntensity, values: sh },
    transitions: { speed: t.motionSpeed, durations: { fast: d[0], default: d[1], moderate: d[2], slow: d[3] } },
  }, null, 2)
}

// ═══════════════════════════════════════════════════════════
// PAGE
// ═══════════════════════════════════════════════════════════

export default function DesignTokensPage() {
  // Load initial state: URL hash > localStorage > defaults
  const [t, setT] = useState<Tokens>(() => {
    const fromHash = decodeFromHash()
    if (fromHash) return { ...defaults, ...fromHash }
    const fromStorage = loadFromStorage()
    if (fromStorage) return fromStorage
    return { ...defaults }
  })
  const [fullscreen, setFullscreen] = useState(false)
  const [themeName, setThemeName] = useState('my-theme')
  const [previewDark, setPreviewDark] = useState(false)
  const set = <K extends keyof Tokens>(k: K, v: Tokens[K]) => setT((p) => ({ ...p, [k]: v }))

  // Persist to localStorage on every change
  useEffect(() => { saveToStorage(t) }, [t])

  // Update URL hash on change (debounced)
  useEffect(() => {
    const timer = setTimeout(() => {
      const hash = encodeToHash(t)
      window.history.replaceState(null, '', hash || window.location.pathname)
    }, 300)
    return () => clearTimeout(timer)
  }, [t])

  const fullCSS = useMemo(() => genFullCSS(t), [t])
  const themeCSS = useMemo(() => genThemeCSS(themeName, t), [t, themeName])
  const tokensJSON = useMemo(() => genTokensJSON(t), [t])

  const shareUrl = useMemo(() => window.location.origin + window.location.pathname + encodeToHash(t), [t])
  const hasChanges = useMemo(() => JSON.stringify(t) !== JSON.stringify(defaults), [t])

  // Dark mode preview: swap tokens
  const previewTokens = useMemo<Tokens>(() => {
    if (!previewDark) return t
    // Invert for dark mode preview
    return {
      ...t,
      primary: '#f1f5f9', secondary: '#94a3b8', muted: '#64748b',
      bg: '#0f172a', bgAlt: '#1e293b', bgSubtle: '#1e293b',
      border: '#334155', borderStrong: '#475569',
      brandSoft: t.brand + '1f',
    }
  }, [t, previewDark])

  return (
    <div className="min-h-screen bg-(--color-bg)">
      <Container className="py-10">
        <div className="mb-8">
          <h1 className="text-(length:--font-size-hero-mobile) font-extrabold text-primary tracking-tighter mb-3">Design Token Customizer</h1>
          <p className="text-(length:--font-size-body) text-secondary max-w-2xl">
            Configure your design system visually. Every change updates the preview in real time. Generate the complete CSS for <code className="bg-(--color-bg-subtle) px-1.5 py-0.5 rounded font-mono text-(length:--font-size-tag)">index.css</code> or a theme override for <code className="bg-(--color-bg-subtle) px-1.5 py-0.5 rounded font-mono text-(length:--font-size-tag)">themes.css</code>.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-6">
          {/* Controls */}
          <div className="space-y-3 lg:max-h-[calc(100vh-180px)] lg:overflow-y-auto lg:pr-1">
            <Card padding="sm">
              <div className="flex items-center justify-between mb-1.5 px-0.5">
                <span className="text-[10px] font-bold text-primary">Presets</span>
                {hasChanges && <button onClick={() => setT({ ...defaults })} className="text-[10px] font-medium text-error hover:underline">Reset</button>}
              </div>
              <div className="flex flex-wrap gap-1">{presets.map((p) => (<button key={p.name} onClick={() => setT({...defaults,...p.t})} className="px-2 py-0.5 rounded text-[10px] font-medium text-secondary hover:bg-(--color-bg-hover) transition-colors border border-border">{p.name}</button>))}</div>
            </Card>
            <Card padding="sm"><div className="text-[10px] font-bold text-primary mb-1.5 px-0.5">Brand</div><div className="space-y-1.5"><ColorCtrl label="Brand" value={t.brand} onChange={(v)=>set('brand',v)} /><ColorCtrl label="Hover" value={t.brandHover} onChange={(v)=>set('brandHover',v)} /><ColorCtrl label="Soft" value={t.brandSoft} onChange={(v)=>set('brandSoft',v)} /></div></Card>
            <Card padding="sm"><div className="text-[10px] font-bold text-primary mb-1.5 px-0.5">Text & Surfaces</div><div className="space-y-1.5"><ColorCtrl label="Primary" value={t.primary} onChange={(v)=>set('primary',v)} /><ColorCtrl label="Secondary" value={t.secondary} onChange={(v)=>set('secondary',v)} /><ColorCtrl label="Background" value={t.bg} onChange={(v)=>set('bg',v)} /><ColorCtrl label="Alt BG" value={t.bgAlt} onChange={(v)=>set('bgAlt',v)} /><ColorCtrl label="Border" value={t.border} onChange={(v)=>set('border',v)} /><ColorCtrl label="Border Strong" value={t.borderStrong} onChange={(v)=>set('borderStrong',v)} /></div></Card>
            <Card padding="sm"><div className="text-[10px] font-bold text-primary mb-1.5 px-0.5">Semantic</div><div className="space-y-1.5"><ColorCtrl label="Success" value={t.success} onChange={(v)=>set('success',v)} /><ColorCtrl label="Warning" value={t.warning} onChange={(v)=>set('warning',v)} /><ColorCtrl label="Error" value={t.error} onChange={(v)=>set('error',v)} /><ColorCtrl label="Purple" value={t.purple} onChange={(v)=>set('purple',v)} /></div></Card>
            <Card padding="sm"><div className="text-[10px] font-bold text-primary mb-1.5 px-0.5">Typography</div><SliderCtrl label="Base Size" value={t.baseSize} onChange={(v)=>set('baseSize',v)} min={12} max={20} suffix="px" /></Card>
            <Card padding="sm"><div className="text-[10px] font-bold text-primary mb-1.5 px-0.5">Layout</div><div className="space-y-2.5"><SegCtrl label="Density" value={t.density} onChange={(v)=>set('density',v as Tokens['density'])} options={[{value:'compact',label:'Compact'},{value:'default',label:'Default'},{value:'spacious',label:'Spacious'}]} /><SliderCtrl label="Section Padding" value={t.sectionPadding} onChange={(v)=>set('sectionPadding',v)} min={32} max={128} suffix="px" /><SliderCtrl label="Card Padding" value={t.cardPadding} onChange={(v)=>set('cardPadding',v)} min={12} max={48} suffix="px" /><SliderCtrl label="Container" value={t.container} onChange={(v)=>set('container',v)} min={800} max={1400} suffix="px" /><SliderCtrl label="Navbar" value={t.navbar} onChange={(v)=>set('navbar',v)} min={48} max={96} suffix="px" /></div></Card>
            <Card padding="sm"><div className="text-[10px] font-bold text-primary mb-1.5 px-0.5">Shape & Motion</div><div className="space-y-2.5"><SegCtrl label="Corners" value={t.radiusScale} onChange={(v)=>set('radiusScale',v as Tokens['radiusScale'])} options={[{value:'sharp',label:'Sharp'},{value:'default',label:'Default'},{value:'rounded',label:'Round'}]} /><SegCtrl label="Shadows" value={t.shadowIntensity} onChange={(v)=>set('shadowIntensity',v as Tokens['shadowIntensity'])} options={[{value:'subtle',label:'Subtle'},{value:'default',label:'Default'},{value:'strong',label:'Strong'}]} /><SegCtrl label="Motion" value={t.motionSpeed} onChange={(v)=>set('motionSpeed',v as Tokens['motionSpeed'])} options={[{value:'instant',label:'Instant'},{value:'fast',label:'Fast'},{value:'default',label:'Default'},{value:'slow',label:'Slow'}]} /></div></Card>
          </div>

          {/* Preview + Code */}
          <div>
            <Tabs tabs={[
              { label: 'Live Preview', content: (
                <div className="pt-4">
                  <div className="flex items-center justify-between mb-3">
                    <button onClick={() => setPreviewDark(!previewDark)} className="text-(length:--font-size-small) font-medium text-secondary hover:text-primary transition-colors flex items-center gap-1.5">
                      {previewDark ? (
                        <><svg width="14" height="14" viewBox="0 0 14 14" fill="none"><circle cx="7" cy="7" r="3" stroke="currentColor" strokeWidth="1.2" /><path d="M7 1v1.5M7 11.5V13M1 7h1.5M11.5 7H13M2.87 2.87l1.06 1.06M10.07 10.07l1.06 1.06M2.87 11.13l1.06-1.06M10.07 3.93l1.06-1.06" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" /></svg>Switch to light</>
                      ) : (
                        <><svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M12.5 7.5a5.5 5.5 0 01-6-6 5.5 5.5 0 106 6z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" /></svg>Switch to dark</>
                      )}
                    </button>
                    <button onClick={() => setFullscreen(true)} className="text-(length:--font-size-small) font-medium text-brand hover:text-brand-hover transition-colors flex items-center gap-1.5">
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M2 5V2h3M9 2h3v3M12 9v3h-3M5 12H2V9" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                      Full screen
                    </button>
                  </div>
                  <LivePreview t={previewTokens} />
                </div>
              )},
              { label: 'index.css', content: (
                <div className="pt-4">
                  <Card padding="none">
                    <div className="flex items-center justify-between px-4 py-2.5 border-b border-border">
                      <div><span className="text-(length:--font-size-body-xs) font-semibold text-primary">index.css</span><span className="text-(length:--font-size-micro) text-muted ml-2">Complete @theme block</span></div>
                      <div className="flex items-center gap-2">
                        <button onClick={() => downloadFile(fullCSS, 'index.css')} className="text-(length:--font-size-small) font-medium text-secondary hover:text-primary transition-colors flex items-center gap-1">
                          <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M6 2v6M3.5 6L6 8.5 8.5 6M2 10h8" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                          Download
                        </button>
                        <CopyButton text={fullCSS} label="Copy" />
                      </div>
                    </div>
                    <pre className="p-4 overflow-x-auto text-[12px] leading-[1.7] font-mono text-primary max-h-[600px] overflow-y-auto"><code>{fullCSS}</code></pre>
                  </Card>
                </div>
              )},
              { label: 'themes.css', content: (
                <div className="pt-4 space-y-4">
                  <Card padding="md">
                    <label className="block text-(length:--font-size-micro) font-medium text-primary mb-1.5">Theme name</label>
                    <input value={themeName} onChange={(e) => setThemeName(e.target.value)} className="w-full max-w-xs bg-(--color-bg) border border-border rounded px-3 py-1.5 text-(length:--font-size-body-xs) font-mono text-primary outline-none focus:border-brand" placeholder="my-theme" />
                    <p className="text-(length:--font-size-micro) text-muted mt-1">Only tokens that differ from defaults are included.</p>
                  </Card>
                  <Card padding="none">
                    <div className="flex items-center justify-between px-4 py-2.5 border-b border-border">
                      <div><span className="text-(length:--font-size-body-xs) font-semibold text-primary">themes.css</span><span className="text-(length:--font-size-micro) text-muted ml-2">Override block</span></div>
                      <div className="flex items-center gap-2">
                        <button onClick={() => downloadFile(themeCSS, 'themes.css')} className="text-(length:--font-size-small) font-medium text-secondary hover:text-primary transition-colors flex items-center gap-1">
                          <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M6 2v6M3.5 6L6 8.5 8.5 6M2 10h8" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                          Download
                        </button>
                        <CopyButton text={themeCSS} label="Copy" />
                      </div>
                    </div>
                    <pre className="p-4 overflow-x-auto text-[12px] leading-[1.7] font-mono text-primary max-h-[400px] overflow-y-auto"><code>{themeCSS}</code></pre>
                  </Card>
                </div>
              )},
              { label: 'JSON', content: (
                <div className="pt-4">
                  <Card padding="none">
                    <div className="flex items-center justify-between px-4 py-2.5 border-b border-border">
                      <div><span className="text-(length:--font-size-body-xs) font-semibold text-primary">tokens.json</span><span className="text-(length:--font-size-micro) text-muted ml-2">For build tools, Figma, or React Native</span></div>
                      <div className="flex items-center gap-2">
                        <button onClick={() => downloadFile(tokensJSON, 'tokens.json')} className="text-(length:--font-size-small) font-medium text-secondary hover:text-primary transition-colors flex items-center gap-1">
                          <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M6 2v6M3.5 6L6 8.5 8.5 6M2 10h8" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                          Download
                        </button>
                        <CopyButton text={tokensJSON} label="Copy" />
                      </div>
                    </div>
                    <pre className="p-4 overflow-x-auto text-[12px] leading-[1.7] font-mono text-primary max-h-[600px] overflow-y-auto"><code>{tokensJSON}</code></pre>
                  </Card>
                </div>
              )},
            ]} />

            {/* Share URL */}
            {hasChanges && (
              <Card padding="sm" className="mt-4">
                <div className="flex items-center gap-3">
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="text-muted flex-shrink-0"><path d="M6 8a3 3 0 004 .5l1.5-1.5a3 3 0 00-4.24-4.24L6.01 4.01M8 6a3 3 0 00-4-.5L2.5 7a3 3 0 004.24 4.24L7.99 9.99" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  <input readOnly value={shareUrl} className="flex-1 bg-(--color-bg-subtle) border border-border rounded px-2 py-1 text-[11px] font-mono text-secondary outline-none truncate" onClick={(e) => (e.target as HTMLInputElement).select()} />
                  <CopyButton text={shareUrl} label="Copy link" />
                </div>
              </Card>
            )}
          </div>
        </div>

        <div className="pt-10 pb-4 text-center"><p className="text-(length:--font-size-small) text-muted">Press <Kbd>⌘</Kbd> + <Kbd>K</Kbd> to navigate</p></div>
      </Container>

      {/* Fullscreen preview modal */}
      {fullscreen && <LivePreview t={previewTokens} fullscreen onClose={() => setFullscreen(false)} />}
    </div>
  )
}
