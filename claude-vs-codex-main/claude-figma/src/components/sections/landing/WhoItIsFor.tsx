import React from 'react'
import Image from 'next/image'

const personas = [
  {
    title: 'Founders & CEOs',
    description: 'Scale your startup with peers who understand the journey. Get tactical advice on fundraising, hiring, and growth.',
    image: '/assets/figma/who-for-1.png',
  },
  {
    title: 'Senior ICs & Leaders',
    description: 'Level up your career with ambitious professionals. Navigate promotions, transitions, and leadership challenges.',
    image: '/assets/figma/who-for-2.png',
  },
]

export function WhoItIsFor() {
  return (
    <section className="container-responsive py-[80px]">
      <div className="text-center">
        <h2 className="text-display-lg text-[--color-dark]">Who it's for</h2>
        <p className="mt-[24px] text-body-lg text-[--color-foreground] max-w-[680px] mx-auto">
          Designed for ambitious professionals ready to accelerate their growth through peer accountability.
        </p>
      </div>
      <div className="mt-[60px] grid grid-cols-1 md:grid-cols-2 gap-[40px]">
        {personas.map((persona) => (
          <div key={persona.title} className="rounded-[--radius-md] bg-[--color-white] overflow-hidden">
            <div className="relative h-[320px]">
              <Image
                src={persona.image}
                alt={persona.title}
                fill
                className="object-cover"
              />
            </div>
            <div className="p-[40px]">
              <h3 className="text-heading-xl text-[--color-dark]">{persona.title}</h3>
              <p className="mt-[18px] text-body-md text-[--color-foreground]">{persona.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

