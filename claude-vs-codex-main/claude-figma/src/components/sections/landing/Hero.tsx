import React from 'react'
import { Button } from '@/components/ui/Button'
import Image from 'next/image'

export function Hero() {
  return (
    <section className="container-responsive">
      <div className="content-width h-[800px] flex items-center">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-[80px] items-center w-full">
          <div>
            <h1 className="text-display-xl text-[--color-dark] max-w-[680px]">
              Mastermind programming for ambitious builders
            </h1>
            <p className="mt-[24px] text-body-lg text-[--color-foreground] max-w-[580px]">
              Join a curated community with proven operators. Ship faster, scale smarter, and get
              unstuck with weekly accountability.
            </p>
            <div className="mt-[40px] flex items-center gap-[18px]">
              <Button>
                Apply now
              </Button>
              <Button variant="secondary">
                See curriculum
              </Button>
            </div>
          </div>
          <div className="relative h-[600px] rounded-[--radius-md] overflow-hidden">
            <Image
              src="/assets/figma/hero-main.png"
              alt="Mastermind community"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  )
}


