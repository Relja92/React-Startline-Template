import { useEffect, useRef } from 'react'

export default function CTA() {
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
    <section ref={ref} className="py-20 md:py-24 bg-bg-alt">
      <div className="max-w-(--size-container-sm) mx-auto px-7">
        <div className="reveal relative bg-(--color-bg) rounded-(--radius-card-lg) border-[1.5px] border-border p-10 md:p-14 text-center overflow-hidden">
          {/* Radial gradient decoration */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-radial-[at_center] from-brand/5 to-transparent rounded-full translate-x-1/2 -translate-y-1/2" />

          <h2 className="text-(length:--font-size-price) md:text-(length:--font-size-h2-mobile) font-extrabold text-primary tracking-tight mb-4 relative">
            Ready to build your community?
          </h2>
          <p className="text-(length:--font-size-body-md) text-secondary leading-relaxed mb-8 max-w-md mx-auto relative">
            Join hundreds of teams who are already using Startline to launch and scale their products faster.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 relative">
            <a href="#" className="bg-brand hover:bg-brand-hover text-white text-(length:--font-size-body) font-semibold py-4 px-8 rounded-(--radius-pill) transition-all duration-(--duration-moderate) hover:-translate-y-0.5 shadow-(--shadow-btn)">
              Get started for free
            </a>
            <a href="#" className="bg-(--color-bg) text-primary text-(length:--font-size-body) font-semibold py-4 px-8 rounded-(--radius-pill) border-[1.5px] border-border-strong transition-all duration-(--duration-moderate) hover:border-brand hover:text-brand hover:-translate-y-0.5">
              Talk to sales
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
