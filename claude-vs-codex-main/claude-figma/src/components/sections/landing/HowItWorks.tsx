import React from 'react'
import Image from 'next/image'

const steps = [
  {
    number: '01',
    title: 'Apply & get matched',
    description: 'Share your goals and challenges. We\'ll match you with the right cohort of 6-8 peers.',
  },
  {
    number: '02',
    title: 'Weekly deep dives',
    description: '90-minute sessions every week. Hot seat format where members present challenges and get solutions.',
  },
  {
    number: '03',
    title: 'Execute & iterate',
    description: 'Take action between sessions. Report back on progress and get accountability from your group.',
  },
]

export function HowItWorks() {
  return (
    <section id="how" className="container-responsive py-[80px]">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-[80px] items-center">
        <div>
          <h2 className="text-display-lg text-[--color-dark]">How it works</h2>
          <div className="mt-[40px] space-y-[40px]">
            {steps.map((step) => (
              <div key={step.number} className="flex gap-[24px]">
                <div className="flex-shrink-0 w-[60px] h-[60px] rounded-[--radius-full] bg-[--color-accent] flex items-center justify-center">
                  <span className="text-heading-lg text-[--color-dark]">{step.number}</span>
                </div>
                <div className="flex-1">
                  <h3 className="text-heading-lg text-[--color-dark]">{step.title}</h3>
                  <p className="mt-[8px] text-body-md text-[--color-foreground]">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="relative h-[600px] rounded-[--radius-md] overflow-hidden">
          <Image
            src="/assets/figma/how-it-works.png"
            alt="How it works"
            fill
            className="object-cover"
          />
        </div>
      </div>
    </section>
  )
}

