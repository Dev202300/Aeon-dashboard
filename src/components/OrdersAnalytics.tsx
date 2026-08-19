import { useMemo, useState } from 'react'
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import PeriodSelect from '@/components/PeriodSelect'
import { currency, type OrderPoint } from '@/data/dashboard'
import { useDashboard } from '@/context/DashboardContext'
import { cn } from '@/lib/utils'

const ALL_SERIES = [
  { key: 'offline' as const, label: 'Offline orders', color: '#347AE2' },
  { key: 'online' as const, label: 'Online orders', color: '#FF9500' },
]

function ChartTooltip({
  active,
  payload,
}: {
  active?: boolean
  payload?: Array<{ payload: OrderPoint }>
}) {
  if (!active || !payload?.length) return null
  const point = payload[0].payload
  return (
    <div className="rounded-xl border border-[#EDF2FC] bg-white px-4 py-3 text-center shadow-[0_12px_32px_-8px_rgba(27,29,41,0.18)]">
      <p className="text-xs font-medium text-steel">{point.date}</p>
      <p className="mt-1 text-[15px] font-bold text-ink">{currency.format(point.amount)}</p>
      <div className="mt-2 flex items-center justify-center gap-3 border-t border-[#F2F5FC] pt-1.5 text-[11px]">
        <span className="font-semibold text-[#347AE2]">Offline: {point.offline}%</span>
        <span className="font-semibold text-[#FF9500]">Online: {point.online}%</span>
      </div>
    </div>
  )
}

/** Soft vertical highlight band behind the active tooltip point. */
function CursorBand({
  points,
  height,
}: {
  points?: Array<{ x: number; y: number }>
  height?: number
}) {
  if (!points?.length || !height) return null
  const x = points[0].x
  return (
    <rect
      x={x - 18}
      y={0}
      width={36}
      height={height}
      rx={10}
      fill="#E8F0FE"
      opacity={0.65}
    />
  )
}

export default function OrdersAnalytics() {
  const { period, setPeriod, analyticsData } = useDashboard()
  const [activeSeries, setActiveSeries] = useState<Record<string, boolean>>({
    offline: true,
    online: true,
  })

  const toggleSeries = (key: string) => {
    setActiveSeries((prev) => {
      const next = { ...prev, [key]: !prev[key] }
      // Don't allow toggling both off
      if (!next.offline && !next.online) return prev
      return next
    })
  }

  const monthTicks = useMemo(() => {
    const seen = new Set<string>()
    return analyticsData
      .filter((d) => {
        if (seen.has(d.month)) return false
        seen.add(d.month)
        return true
      })
      .map((d) => d.date)
  }, [analyticsData])

  return (
    <section aria-label="Orders analytics" className="card-surface flex flex-col p-5 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
        <h2 className="text-lg font-bold tracking-tight text-ink">Orders Analytics</h2>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <ul className="flex items-center gap-4" aria-label="Chart legend">
            {ALL_SERIES.map((s) => {
              const isEnabled = activeSeries[s.key]
              return (
                <li key={s.key}>
                  <button
                    type="button"
                    onClick={() => toggleSeries(s.key)}
                    title={`Click to ${isEnabled ? 'hide' : 'show'} ${s.label}`}
                    className={cn(
                      'focus-ring flex items-center gap-2 rounded-lg px-2 py-1 text-sm font-medium transition-all',
                      isEnabled ? 'text-ink' : 'text-steel/50 opacity-60 line-through',
                    )}
                  >
                    <span
                      className="h-2.5 w-2.5 rounded-full transition-transform"
                      style={{ backgroundColor: isEnabled ? s.color : '#CBD5E1' }}
                      aria-hidden="true"
                    />
                    {s.label}
                  </button>
                </li>
              )
            })}
          </ul>
          <PeriodSelect value={period} onChange={setPeriod} />
        </div>
      </div>

      <div className="mt-6 h-[300px] w-full sm:h-[340px]">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={analyticsData} margin={{ top: 8, right: 8, bottom: 0, left: -14 }}>
            <CartesianGrid vertical={false} stroke="#EDF2FA" strokeDasharray="0" />
            <XAxis
              dataKey="date"
              ticks={monthTicks}
              tickFormatter={(date: string) => {
                const found = analyticsData.find((d) => d.date === date)
                return found?.month ?? date
              }}
              tickLine={false}
              axisLine={false}
              tick={{ fill: '#7C8DB5', fontSize: 13, fontWeight: 500 }}
              tickMargin={14}
            />
            <YAxis
              domain={[0, 100]}
              ticks={[0, 20, 40, 60, 80, 100]}
              tickLine={false}
              axisLine={false}
              tick={{ fill: '#7C8DB5', fontSize: 13, fontWeight: 500 }}
              tickMargin={8}
            />
            <Tooltip
              content={<ChartTooltip />}
              cursor={<CursorBand />}
              isAnimationActive={false}
            />
            {ALL_SERIES.map((s) =>
              activeSeries[s.key] ? (
                <Line
                  key={s.key}
                  type="monotone"
                  dataKey={s.key}
                  name={s.label}
                  stroke={s.color}
                  strokeWidth={2.5}
                  dot={false}
                  activeDot={{
                    r: 5,
                    fill: s.color,
                    stroke: '#ffffff',
                    strokeWidth: 2.5,
                  }}
                />
              ) : null,
            )}
          </LineChart>
        </ResponsiveContainer>
      </div>
    </section>
  )
}
