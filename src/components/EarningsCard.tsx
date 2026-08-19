import { useState, useRef, useEffect } from 'react'
import { MoreHorizontal, Download, Target, RefreshCw } from 'lucide-react'
import { earnings } from '@/data/dashboard'
import { toast } from 'sonner'
import { cn } from '@/lib/utils'

const SIZE = 260
const CENTER = SIZE / 2
const STROKE = 15
const RADII = [104, 79, 54] // outer → inner

function polar(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) }
}

function arcPath(r: number, percent: number) {
  const clamped = Math.min(percent, 99.99)
  const start = polar(CENTER, CENTER, r, 0)
  const end = polar(CENTER, CENTER, r, (clamped / 100) * 360)
  const largeArc = clamped > 50 ? 1 : 0
  return `M ${start.x} ${start.y} A ${r} ${r} 0 ${largeArc} 1 ${end.x} ${end.y}`
}

export default function EarningsCard() {
  const [activeSlice, setActiveSlice] = useState<string | null>(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false)
      }
    }
    document.addEventListener('mousedown', handleOutside)
    return () => document.removeEventListener('mousedown', handleOutside)
  }, [])

  const handleExport = () => {
    setMenuOpen(false)
    toast.success('Earnings breakdown summary exported to CSV!')
  }

  const handleSetTarget = () => {
    setMenuOpen(false)
    toast.info('Target: Projected Q4 Revenue Target set to $1,250,000')
  }

  const handleRefresh = () => {
    setMenuOpen(false)
    toast.success('Earnings calculation synchronised with latest orders')
  }

  return (
    <section
      aria-label="Earnings breakdown"
      className="card-surface flex flex-col p-5 sm:p-7"
    >
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold tracking-tight text-ink">Earnings</h2>

        {/* Options Menu */}
        <div ref={menuRef} className="relative">
          <button
            type="button"
            aria-label="Earnings options"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
            className="focus-ring rounded-lg p-2 text-ink transition-colors hover:bg-brand-50"
          >
            <MoreHorizontal className="h-5 w-5" />
          </button>

          {menuOpen && (
            <div className="absolute right-0 z-30 mt-1.5 w-48 overflow-hidden rounded-xl border border-[#E6EDFF] bg-white py-1 shadow-[0_12px_32px_-8px_rgba(27,29,41,0.18)]">
              <button
                type="button"
                onClick={handleExport}
                className="focus-ring flex w-full items-center gap-2.5 px-3.5 py-2 text-left text-xs font-medium text-ink hover:bg-brand-50"
              >
                <Download className="h-3.5 w-3.5 text-steel" />
                Export CSV Report
              </button>
              <button
                type="button"
                onClick={handleSetTarget}
                className="focus-ring flex w-full items-center gap-2.5 px-3.5 py-2 text-left text-xs font-medium text-ink hover:bg-brand-50"
              >
                <Target className="h-3.5 w-3.5 text-steel" />
                Set Channel Target
              </button>
              <button
                type="button"
                onClick={handleRefresh}
                className="focus-ring flex w-full items-center gap-2.5 px-3.5 py-2 text-left text-xs font-medium text-ink hover:bg-brand-50"
              >
                <RefreshCw className="h-3.5 w-3.5 text-steel" />
                Recalculate Totals
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="relative mt-4 flex flex-1 items-center justify-center">
        <svg
          viewBox={`0 0 ${SIZE} ${SIZE}`}
          className="h-auto w-full max-w-[300px]"
          role="img"
          aria-label="Earnings: Trade 78 percent, Online 64 percent, Offline 56 percent"
        >
          <defs>
            {earnings.map((slice) => (
              <linearGradient
                key={slice.id}
                id={`earnings-gradient-${slice.id}`}
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stopColor={slice.gradient[0]} />
                <stop offset="100%" stopColor={slice.gradient[1]} />
              </linearGradient>
            ))}
          </defs>

          {earnings.map((slice, i) => {
            const isHovered = activeSlice === slice.id
            const isDimmed = activeSlice !== null && !isHovered

            return (
              <g
                key={slice.id}
                onMouseEnter={() => setActiveSlice(slice.id)}
                onMouseLeave={() => setActiveSlice(null)}
                className="cursor-pointer transition-opacity duration-200"
                style={{ opacity: isDimmed ? 0.35 : 1 }}
              >
                <circle
                  cx={CENTER}
                  cy={CENTER}
                  r={RADII[i]}
                  fill="none"
                  stroke={slice.trackColor}
                  strokeWidth={STROKE}
                />
                <path
                  d={arcPath(RADII[i], slice.value)}
                  fill="none"
                  stroke={`url(#earnings-gradient-${slice.id})`}
                  strokeWidth={isHovered ? STROKE + 3 : STROKE}
                  strokeLinecap="round"
                  className="transition-all duration-200"
                />
              </g>
            )
          })}
        </svg>

        {/* Center Hover Feedback */}
        {activeSlice && (
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
            {(() => {
              const current = earnings.find((e) => e.id === activeSlice)
              if (!current) return null
              return (
                <div>
                  <span className="text-2xl font-bold tracking-tight text-ink">{current.value}%</span>
                  <p className="text-xs font-semibold text-steel">{current.label} Share</p>
                </div>
              )
            })()}
          </div>
        )}
      </div>

      <ul className="mt-6 flex flex-wrap items-center justify-center gap-x-8 gap-y-2" aria-label="Earnings legend">
        {[...earnings].reverse().map((slice) => (
          <li key={slice.id}>
            <button
              type="button"
              onMouseEnter={() => setActiveSlice(slice.id)}
              onMouseLeave={() => setActiveSlice(null)}
              onClick={() => toast.info(`${slice.label} Channel: ${slice.value}% of current revenue targets`)}
              className={cn(
                'focus-ring flex items-center gap-2 rounded-lg px-2 py-1 text-sm font-medium transition-colors',
                activeSlice === slice.id ? 'bg-brand-50 text-brand-600 font-bold' : 'text-ink hover:bg-brand-50/50',
              )}
            >
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: slice.color }}
                aria-hidden="true"
              />
              {slice.label} ({slice.value}%)
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}
