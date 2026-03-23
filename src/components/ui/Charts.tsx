import { cn } from '../../lib/cn'

// ─── Line Chart ───

interface LineChartProps {
  data: { label: string; value: number }[]
  height?: number
  color?: string
  showGrid?: boolean
  showDots?: boolean
  showArea?: boolean
  className?: string
}

export function LineChart({ data, height = 160, color, showGrid = true, showDots = true, showArea = true, className }: LineChartProps) {
  if (data.length === 0) return null
  const max = Math.max(...data.map((d) => d.value))
  const min = Math.min(...data.map((d) => d.value))
  const range = max - min || 1
  const w = 600
  const pad = 30
  const gradientId = `lineGrad-${Math.random().toString(36).slice(2, 8)}`

  const points = data.map((d, i) => ({
    x: pad + (i / (data.length - 1)) * (w - pad * 2),
    y: pad + (1 - (d.value - min) / range) * (height - pad * 2),
  }))

  const line = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x},${p.y}`).join(' ')
  const area = `${line} L${points[points.length - 1].x},${height} L${points[0].x},${height} Z`
  const strokeColor = color ?? 'var(--color-brand)'

  return (
    <svg viewBox={`0 0 ${w} ${height}`} className={cn('w-full h-auto', className)}>
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={strokeColor} stopOpacity="0.2" />
          <stop offset="100%" stopColor={strokeColor} stopOpacity="0" />
        </linearGradient>
      </defs>
      {showGrid && [0.25, 0.5, 0.75].map((pct) => (
        <line key={pct} x1={pad} x2={w - pad} y1={pad + pct * (height - pad * 2)} y2={pad + pct * (height - pad * 2)} stroke="var(--color-border)" strokeWidth="0.5" strokeDasharray="4 4" />
      ))}
      {showArea && <path d={area} fill={`url(#${gradientId})`} />}
      <path d={line} fill="none" stroke={strokeColor} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      {showDots && points.map((p, i) => (
        <g key={i}>
          <circle cx={p.x} cy={p.y} r="4" fill="var(--color-bg)" stroke={strokeColor} strokeWidth="2" />
          <text x={p.x} y={height - 5} textAnchor="middle" className="text-[10px] fill-muted">{data[i].label}</text>
        </g>
      ))}
    </svg>
  )
}

// ─── Bar Chart ───

interface BarChartProps {
  data: { label: string; value: number; color?: string }[]
  height?: number
  color?: string
  className?: string
}

export function BarChart({ data, height = 180, color, className }: BarChartProps) {
  if (data.length === 0) return null
  const max = Math.max(...data.map((d) => d.value))
  const barWidth = Math.min(50, 500 / data.length - 10)
  const defaultColor = color ?? 'var(--color-brand)'

  return (
    <svg viewBox={`0 0 ${data.length * (barWidth + 20) + 40} ${height}`} className={cn('w-full h-auto', className)}>
      {data.map((d, i) => {
        const barH = (d.value / max) * (height - 50)
        const x = 20 + i * (barWidth + 20)
        return (
          <g key={i}>
            <rect x={x} y={height - 30 - barH} width={barWidth} height={barH} rx="4" fill={d.color ?? defaultColor} opacity="0.85" />
            <text x={x + barWidth / 2} y={height - 30 - barH - 8} textAnchor="middle" className="text-[11px] fill-primary font-medium">{d.value}</text>
            <text x={x + barWidth / 2} y={height - 10} textAnchor="middle" className="text-[10px] fill-muted">{d.label}</text>
          </g>
        )
      })}
    </svg>
  )
}

// ─── Donut Chart ───

interface DonutSegment {
  label: string
  value: number
  color: string
}

interface DonutChartProps {
  segments: DonutSegment[]
  size?: number
  showLegend?: boolean
  centerLabel?: string
  className?: string
}

export function DonutChart({ segments, size = 140, showLegend = true, centerLabel = 'Total', className }: DonutChartProps) {
  const total = segments.reduce((s, d) => s + d.value, 0)
  const r = size / 2 - 10
  const cx = size / 2
  const cy = size / 2

  const paths = segments.reduce<Array<{ d: string; color: string; _endAngle: number }>>((acc, seg) => {
    const prevAngle = acc.length === 0 ? -90 : acc[acc.length - 1]._endAngle
    const angle = (seg.value / total) * 360
    const endAngle = prevAngle + angle
    const largeArc = angle > 180 ? 1 : 0

    const x1 = cx + r * Math.cos((prevAngle * Math.PI) / 180)
    const y1 = cy + r * Math.sin((prevAngle * Math.PI) / 180)
    const x2 = cx + r * Math.cos((endAngle * Math.PI) / 180)
    const y2 = cy + r * Math.sin((endAngle * Math.PI) / 180)

    acc.push({ d: `M${cx},${cy} L${x1},${y1} A${r},${r} 0 ${largeArc},1 ${x2},${y2} Z`, color: seg.color, _endAngle: endAngle })
    return acc
  }, [])

  return (
    <div className={cn('flex items-center gap-6', className)}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="flex-shrink-0">
        {paths.map((p, i) => (
          <path key={i} d={p.d} fill={p.color} opacity="0.85" />
        ))}
        <circle cx={cx} cy={cy} r={r * 0.55} fill="var(--color-bg)" />
        <text x={cx} y={cy - 4} textAnchor="middle" className="text-[18px] fill-primary font-bold">{total}</text>
        <text x={cx} y={cy + 12} textAnchor="middle" className="text-[10px] fill-muted">{centerLabel}</text>
      </svg>
      {showLegend && (
        <div className="space-y-2">
          {segments.map((seg) => (
            <div key={seg.label} className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-sm flex-shrink-0" style={{ background: seg.color }} />
              <span className="text-(length:--font-size-small) text-secondary">{seg.label}</span>
              <span className="text-(length:--font-size-small) font-medium text-primary ml-auto">{seg.value}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
