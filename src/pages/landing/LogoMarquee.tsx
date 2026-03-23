const logos = [
  'CreatorHub', 'StreamPro', 'ContentFlow', 'MediaSync', 'FanBase', 'PayLink'
]

export default function LogoMarquee() {
  return (
    <section className="py-12 border-y border-border bg-bg-alt">
      <div className="max-w-(--size-container) mx-auto px-7">
        <p className="text-(length:--font-size-caption) text-muted text-center mb-6 tracking-wide uppercase font-medium">
          Trusted by creators & community builders
        </p>
      </div>
      <div className="relative overflow-hidden">
        {/* Gradient fades */}
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-bg-alt to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-bg-alt to-transparent z-10" />

        <div className="flex animate-marquee">
          {[...logos, ...logos].map((name, i) => (
            <div key={i} className="flex-shrink-0 mx-10 flex items-center gap-2">
              <div className="w-(--size-icon-sm) h-(--size-icon-sm) rounded-lg bg-border flex items-center justify-center">
                <span className="text-(length:--font-size-body-xs) font-bold text-muted">{name[0]}</span>
              </div>
              <span className="text-(length:--font-size-body-md) font-semibold text-muted whitespace-nowrap">{name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
