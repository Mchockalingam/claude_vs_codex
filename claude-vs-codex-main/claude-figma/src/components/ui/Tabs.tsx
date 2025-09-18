import React from 'react'

export type TabItem = {
  key: string
  label: string
}

export type TabsProps = {
  items: TabItem[]
  value: string
  onChange: (key: string) => void
  className?: string
}

export function Tabs({ items, value, onChange, className = '' }: TabsProps) {
  return (
    <div className={`flex gap-1 rounded-lg bg-neutral-100 p-1 ${className}`}>
      {items.map((item) => {
        const active = item.key === value
        return (
          <button
            key={item.key}
            onClick={() => onChange(item.key)}
            className={`px-3 h-8 rounded-md text-sm font-medium transition-colors ${
              active ? 'bg-white shadow-sm text-neutral-900' : 'text-neutral-600 hover:text-neutral-900'
            }`}
          >
            {item.label}
          </button>
        )
      })}
    </div>
  )
}



