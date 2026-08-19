import { useEffect, useRef, useState } from 'react'
import { Check, ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'

const OPTIONS = ['Daily', 'Weekly', 'Monthly', 'Yearly'] as const
export type Period = (typeof OPTIONS)[number]

export default function PeriodSelect({
  value,
  onChange,
  className,
}: {
  value: Period
  onChange: (p: Period) => void
  className?: string
}) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const onPointerDown = (e: PointerEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <div ref={ref} className={cn('relative', className)}>
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="focus-ring flex items-center gap-2 rounded-xl border border-[#EDF2FC] bg-white px-3.5 py-2 text-sm font-medium text-ink shadow-[0_2px_8px_-2px_rgba(52,122,226,0.10)] transition-colors hover:bg-brand-50/60"
      >
        {value}
        <ChevronDown
          className={cn('h-4 w-4 text-steel transition-transform duration-200', open && 'rotate-180')}
        />
      </button>

      {open ? (
        <ul
          role="listbox"
          aria-label="Select period"
          className="absolute right-0 z-30 mt-2 w-36 overflow-hidden rounded-xl border border-[#E6EDFF] bg-white py-1.5 shadow-[0_12px_32px_-8px_rgba(27,29,41,0.16)]"
        >
          {OPTIONS.map((option) => (
            <li key={option}>
              <button
                type="button"
                role="option"
                aria-selected={option === value}
                onClick={() => {
                  onChange(option)
                  setOpen(false)
                }}
                className={cn(
                  'focus-ring flex w-full items-center justify-between px-3.5 py-2 text-left text-sm font-medium transition-colors',
                  option === value ? 'text-brand-600' : 'text-ink-soft hover:bg-brand-50/70',
                )}
              >
                {option}
                {option === value ? <Check className="h-4 w-4" /> : null}
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  )
}
