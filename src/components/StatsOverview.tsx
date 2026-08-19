import {
  ArrowDownRight,
  ArrowUpRight,
  BadgeCheck,
  ShoppingBag,
  Undo2,
  Users,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { type StatItemData } from '@/data/dashboard'
import { useDashboard } from '@/context/DashboardContext'
import { toast } from 'sonner'

const ICONS: Record<StatItemData['icon'], React.ComponentType<{ className?: string }>> = {
  users: Users,
  product: ShoppingBag,
  check: BadgeCheck,
  refund: Undo2,
}

function StatItem({ stat }: { stat: StatItemData }) {
  const Icon = ICONS[stat.icon]
  const TrendIcon = stat.trend === 'up' ? ArrowUpRight : ArrowDownRight
  const trendColor = stat.trend === 'up' ? 'text-success' : 'text-danger'

  return (
    <div
      onClick={() => toast.info(`${stat.label}: ${stat.value} (${stat.trendPercent})`)}
      className="group flex cursor-pointer items-start justify-between gap-4 rounded-xl p-2 transition-colors hover:bg-brand-50/40 lg:px-5 lg:py-1"
    >
      <div>
        <p className="text-[26px] font-bold leading-tight tracking-tight text-ink transition-transform group-hover:scale-[1.02] xl:text-[28px]">
          {stat.value}
        </p>
        <p className="mt-1.5 text-[15px] font-medium text-ink">{stat.label}</p>
        <p className="mt-3.5 flex items-center gap-2 whitespace-nowrap text-sm font-medium">
          <TrendIcon className={cn('h-[18px] w-[18px] shrink-0', trendColor)} strokeWidth={2.2} />
          <span className="text-steel">{stat.trendValue}</span>
          <span className="text-[13px] text-[#A9B4CE]">{stat.trendPercent}</span>
        </p>
      </div>
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600 transition-all group-hover:bg-brand-600 group-hover:text-white">
        <Icon className="h-[22px] w-[22px]" />
      </span>
    </div>
  )
}

export default function StatsOverview() {
  const { stats } = useDashboard()

  return (
    <section aria-label="Key metrics" className="card-surface p-5 sm:p-6">
      <div className="grid grid-cols-1 gap-y-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-y-0 lg:divide-x lg:divide-[#EDF2FC]">
        {stats.map((stat) => (
          <StatItem key={stat.id} stat={stat} />
        ))}
      </div>
    </section>
  )
}
