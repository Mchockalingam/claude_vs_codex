import React from 'react'
import type { Testimonial } from '@/types/landing'

const testimonials: Testimonial[] = [
  {
    quote: "The accountability and insights from my mastermind group have been game-changing. We've helped each other close deals, hire key roles, and navigate tough decisions.",
    author: "Sarah Chen",
    role: "Founder & CEO, TechStart",
    rating: 5,
  },
  {
    quote: "Having a trusted group of peers who understand the challenges of scaling a business is invaluable. The ROI on this investment has been 10x.",
    author: "Michael Rodriguez",
    role: "VP Engineering, ScaleUp",
    rating: 5,
  },
  {
    quote: "The structured format and expert facilitation make every session incredibly productive. I leave with actionable insights every single week.",
    author: "Emily Watson",
    role: "Head of Product, GrowthCo",
    rating: 5,
  },
]

export function Testimonials() {
  return (
    <section className="container-responsive">
      <div className="content-width h-[640px] flex items-center">
        <div className="rounded-[--radius-md] bg-[--color-accent] px-[80px] py-[80px] w-full">
        <h2 className="text-display-lg text-[--color-dark] text-center">What members say</h2>
        <div className="mt-[60px] grid grid-cols-1 md:grid-cols-3 gap-[40px]">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-[--color-white] rounded-[--radius-sm] p-[32px]">
              <div className="flex gap-[4px] mb-[24px]">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-[--color-accent]" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-body-md text-[--color-foreground] mb-[24px]">&ldquo;{testimonial.quote}&rdquo;</p>
              <div>
                <p className="text-body-sm font-bold text-[--color-dark]">{testimonial.author}</p>
                <p className="text-caption text-[--color-foreground] mt-[4px]">{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
    </section>
  )
}

