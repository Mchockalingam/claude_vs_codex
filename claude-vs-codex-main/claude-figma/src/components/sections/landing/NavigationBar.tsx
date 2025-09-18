import React from 'react'
import { Button } from '@/components/ui/Button'

export function NavigationBar() {
  return (
    <div className="container-responsive">
      <div className="content-width h-[58px] flex items-center justify-between rounded-[--radius-sm] bg-[--color-white] mt-[80px] px-[24px]">
        <div className="flex items-center gap-[10px]">
          <div className="h-[32px] w-[32px] rounded-[--radius-xs] bg-[--color-dark]" />
          <span className="text-heading-lg text-[--color-dark]">Alliatus</span>
        </div>
        <nav className="hidden md:flex items-center gap-[40px]">
          <a href="#how" className="text-body-sm text-[--color-foreground] hover:text-[--color-dark] transition-colors">
            How it works
          </a>
          <a href="#pricing" className="text-body-sm text-[--color-foreground] hover:text-[--color-dark] transition-colors">
            Pricing
          </a>
          <a href="#faq" className="text-body-sm text-[--color-foreground] hover:text-[--color-dark] transition-colors">
            FAQ
          </a>
        </nav>
        <div className="flex items-center gap-[18px]">
          <Button variant="ghost" size="sm">
            Log in
          </Button>
          <Button size="sm">
            Get started
          </Button>
        </div>
      </div>
    </div>
  )
}


