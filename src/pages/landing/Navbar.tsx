import { useState } from 'react'
import { useScrolled } from '@/hooks'

export default function Navbar() {
  const scrolled = useScrolled()
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <nav className={`fixed top-0 left-0 right-0 z-(--z-sticky) transition-all duration-(--duration-moderate) ${scrolled ? 'h-(--size-navbar-scrolled) border-b border-border bg-(--color-bg)/95 backdrop-blur-md shadow-(--shadow-sm)' : 'h-(--size-navbar) bg-(--color-bg)/92 backdrop-blur-md'}`}>
      <div className="max-w-(--size-container) mx-auto px-7 h-full flex items-center justify-between">
        {/* Logo */}
        <a href="/" className="text-(length:--font-size-logo) font-extrabold text-primary tracking-tight">
          Startline
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <a href="#product" className="text-sm font-medium text-secondary hover:text-primary transition-colors">Product</a>
          <a href="#features" className="text-sm font-medium text-secondary hover:text-primary transition-colors">Features</a>
          <a href="#usecases" className="text-sm font-medium text-secondary hover:text-primary transition-colors">Use Cases</a>
          <a href="#faq" className="text-sm font-medium text-secondary hover:text-primary transition-colors">FAQ</a>
        </div>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-4">
          <a href="#" className="text-sm font-medium text-secondary hover:text-primary transition-colors">Login</a>
          <a href="#" className="bg-brand hover:bg-brand-hover text-white text-sm font-semibold py-2.5 px-5 rounded-(--radius-pill) transition-all duration-(--duration-moderate) hover:-translate-y-0.5 shadow-(--shadow-btn)">
            Get Started
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 w-6"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
        >
          <span className={`block h-0.5 bg-primary transition-all duration-(--duration-moderate) ${mobileOpen ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`block h-0.5 bg-primary transition-all duration-(--duration-moderate) ${mobileOpen ? 'opacity-0' : ''}`} />
          <span className={`block h-0.5 bg-primary transition-all duration-(--duration-moderate) ${mobileOpen ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden fixed top-(--size-navbar-scrolled) left-0 right-0 bg-(--color-bg) border-b border-border p-6 flex flex-col gap-4">
          <a href="#product" className="text-sm font-medium text-secondary" onClick={() => setMobileOpen(false)}>Product</a>
          <a href="#features" className="text-sm font-medium text-secondary" onClick={() => setMobileOpen(false)}>Features</a>
          <a href="#usecases" className="text-sm font-medium text-secondary" onClick={() => setMobileOpen(false)}>Use Cases</a>
          <a href="#faq" className="text-sm font-medium text-secondary" onClick={() => setMobileOpen(false)}>FAQ</a>
          <div className="flex gap-3 pt-2">
            <a href="#" className="text-sm font-medium text-secondary">Login</a>
            <a href="#" className="bg-brand text-white text-sm font-semibold py-2 px-5 rounded-(--radius-pill)">Get Started</a>
          </div>
        </div>
      )}
    </nav>
  )
}
