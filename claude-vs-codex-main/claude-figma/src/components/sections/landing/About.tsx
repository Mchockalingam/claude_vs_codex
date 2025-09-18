import React from 'react'
import Image from 'next/image'

const benefits = [
  'Weekly 90-minute sessions with your cohort',
  'Hot seat format for deep problem-solving',
  'Private Slack channel for ongoing support',
  'Curated resources and frameworks',
  'Quarterly goal setting and reviews',
  'Access to expert guest speakers',
]

export function About() {
  return (
    <section className="container-responsive">
      <div className="content-width h-[1105px] flex items-center">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-[80px] items-center w-full">
        <div className="relative h-[500px] rounded-[--radius-md] overflow-hidden">
          <Image
            src="/assets/figma/about-team.png"
            alt="Team collaboration"
            fill
            className="object-cover"
          />
        </div>
        <div>
          <h2 className="text-display-lg text-[--color-dark]">About the program</h2>
          <p className="mt-[24px] text-body-lg text-[--color-foreground]">
            Our masterminds bring together ambitious professionals in small, curated groups. 
            Each cohort becomes a trusted advisory board helping members navigate challenges, 
            make better decisions, and accelerate growth.
          </p>
          <div className="mt-[40px]">
            <h3 className="text-heading-lg text-[--color-dark] mb-[24px]">What&apos;s included</h3>
            <ul className="space-y-[18px]">
              {benefits.map((benefit) => (
                <li key={benefit} className="flex items-start gap-[12px]">
                  <svg 
                    className="w-5 h-5 mt-[2px] flex-shrink-0 text-[--color-accent-alt]" 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-body-md text-[--color-foreground]">{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
    </section>
  )
}