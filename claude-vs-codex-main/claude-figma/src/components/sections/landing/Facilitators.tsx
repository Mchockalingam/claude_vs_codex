import React from 'react'
import Image from 'next/image'

const facilitators = [
  {
    name: 'David Park',
    role: '3x Founder, $50M Exit',
    bio: 'Built and sold two SaaS companies. Now helping founders scale through strategic thinking.',
    image: '/assets/figma/facilitator-1.png',
  },
  {
    name: 'Lisa Thompson',
    role: 'Former VP Product, Meta',
    bio: 'Led product teams at Meta and Google. Expert in product strategy and team building.',
    image: '/assets/figma/facilitator-2.png',
  },
  {
    name: 'James Wilson',
    role: 'Executive Coach',
    bio: 'Coached 100+ executives. Specializes in leadership development and organizational design.',
    image: '/assets/figma/facilitator-3.png',
  },
  {
    name: 'Maria Garcia',
    role: 'Growth Advisor',
    bio: 'Helped 50+ startups achieve product-market fit. Expert in growth and go-to-market strategy.',
    image: '/assets/figma/facilitator-4.png',
  },
]

export function Facilitators() {
  return (
    <section className="container-responsive py-[80px]">
      <div className="text-center">
        <h2 className="text-display-lg text-[--color-dark]">Expert facilitators</h2>
        <p className="mt-[24px] text-body-lg text-[--color-foreground] max-w-[680px] mx-auto">
          Learn from operators who've been there. Our facilitators bring decades of experience building and scaling companies.
        </p>
      </div>
      <div className="mt-[60px] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[40px]">
        {facilitators.map((facilitator) => (
          <div key={facilitator.name} className="text-center">
            <div className="relative w-[200px] h-[200px] mx-auto rounded-[--radius-full] overflow-hidden">
              <Image
                src={facilitator.image}
                alt={facilitator.name}
                fill
                className="object-cover"
              />
            </div>
            <h3 className="mt-[24px] text-heading-lg text-[--color-dark]">{facilitator.name}</h3>
            <p className="mt-[8px] text-body-sm font-bold text-[--color-accent-alt]">{facilitator.role}</p>
            <p className="mt-[12px] text-body-sm text-[--color-foreground]">{facilitator.bio}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

