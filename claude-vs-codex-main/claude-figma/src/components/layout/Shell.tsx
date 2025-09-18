import React from 'react'

type ShellProps = {
  sidebar: React.ReactNode
  header: React.ReactNode
  children: React.ReactNode
}

export function Shell({ sidebar, header, children }: ShellProps) {
  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-[280px_1fr]">
      <aside className="hidden lg:block border-r border-neutral-200 bg-white">{sidebar}</aside>
      <div className="flex min-h-screen flex-col">
        <header className="sticky top-0 z-10 bg-white border-b border-neutral-200">{header}</header>
        <main className="flex-1 bg-neutral-50">{children}</main>
      </div>
    </div>
  )
}



