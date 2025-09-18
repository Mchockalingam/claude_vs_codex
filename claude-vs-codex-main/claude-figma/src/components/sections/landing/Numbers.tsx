import React from 'react'
import type { StatItem } from '@/types/landing'

const stats: StatItem[] = [
  { label: 'Active members', value: '250+' },
  { label: 'Sessions held', value: '1200+' },
  { label: 'Member satisfaction', value: '98%' },
]

export function Numbers() {
  return (
    <section className="container-responsive">
      <div className="content-width h-[166px] flex items-center">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-[40px] rounded-[--radius-md] bg-[--color-white] px-[80px] py-[40px] w-full">
          {stats.map((s, index) => (
            <div key={s.label} className="text-center relative">
              <div className="text-display-lg text-[--color-dark]">{s.value}</div>
              <div className="text-body-md text-[--color-foreground] mt-[8px]">{s.label}</div>
              {index < stats.length - 1 && (
                <div className="hidden sm:block absolute right-0 top-1/2 -translate-y-1/2 w-[1px] h-[60px] bg-[--color-muted]" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}