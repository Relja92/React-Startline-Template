import { useState, useEffect, useRef } from 'react'

const faqs = [
  {
    q: 'What is this template built with?',
    a: 'Startline is built with React 19, TypeScript, Tailwind CSS v4, and Vite. It includes a full design system with 24+ reusable components, custom hooks, and design tokens — all production-ready.',
  },
  {
    q: 'Can I use this for commercial projects?',
    a: 'Yes! Once purchased, you can use Startline for unlimited personal and commercial projects. Build client sites, SaaS products, internal tools, or anything else you need.',
  },
  {
    q: 'Is the design system customizable?',
    a: 'Absolutely. All colors, typography, spacing, shadows, and radii are defined as design tokens in a single CSS file. Change one value and it updates across every component instantly.',
  },
  {
    q: 'What components are included?',
    a: 'Startline ships with buttons, badges, avatars, cards, inputs, selects, toggles, checkboxes, data tables, accordions, tabs, pricing cards, notification pills, grids, and more — all fully typed.',
  },
  {
    q: 'Do I get updates and support?',
    a: 'Yes. Your purchase includes future updates and access to our support channel. We regularly add new components, pages, and improvements based on community feedback.',
  },
]

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="border border-border rounded-(--radius-inner) bg-(--color-bg) overflow-hidden transition-all duration-(--duration-moderate)">
      <button
        className="w-full flex items-center justify-between px-5 py-4 text-left group"
        onClick={() => setOpen(!open)}
      >
        <span className="text-(length:--font-size-body-md) font-semibold text-primary group-hover:text-brand transition-colors pr-4">{q}</span>
        <span className={`flex-shrink-0 w-6 h-6 rounded-full bg-bg-subtle flex items-center justify-center transition-transform duration-(--duration-moderate) ${open ? 'rotate-45' : ''}`}>
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path d="M6 2v8M2 6h8" stroke="var(--color-secondary)" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </span>
      </button>
      <div
        className="overflow-hidden transition-all duration-(--duration-moderate) ease-in-out"
        style={{ maxHeight: open ? '200px' : '0px' }}
      >
        <p className="px-5 pb-4 text-(length:--font-size-body-xs) text-secondary leading-relaxed">{a}</p>
      </div>
    </div>
  )
}

export default function FAQ() {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-fade-in-up')
          }
        })
      },
      { threshold: 0.1 }
    )
    const els = ref.current?.querySelectorAll('.reveal')
    els?.forEach((el) => observer.observe(el))
    return () => els?.forEach((el) => observer.unobserve(el))
  }, [])

  return (
    <section ref={ref} id="faq" className="py-20 md:py-24">
      <div className="max-w-(--size-container-xs) mx-auto px-7">
        <div className="text-center mb-12">
          <h2 className="reveal text-(length:--font-size-h2-mobile) md:text-(length:--font-size-h2) font-extrabold text-primary tracking-tight mb-4">
            Frequently asked questions
          </h2>
          <p className="reveal text-(length:--font-size-body) text-secondary" style={{ animationDelay: '0.1s' }}>
            Got questions? We've got answers.
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div key={i} className="reveal" style={{ animationDelay: `${(i + 1) * 0.1}s` }}>
              <FAQItem q={faq.q} a={faq.a} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
