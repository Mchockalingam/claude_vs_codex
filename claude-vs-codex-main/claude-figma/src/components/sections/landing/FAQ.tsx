'use client'

import React, { useState } from 'react'
import Image from 'next/image'

const faqs = [
  {
    question: 'How are mastermind groups formed?',
    answer: 'We carefully match members based on experience level, industry, goals, and timezone. Groups are kept small (6-8 members) to ensure everyone gets value from each session.',
  },
  {
    question: 'What happens in a typical session?',
    answer: 'Each 90-minute session follows a structured format: quick wins sharing (15 min), hot seat presentations (60 min), and action planning (15 min). Members take turns presenting challenges and getting feedback.',
  },
  {
    question: 'What if I need to miss a session?',
    answer: 'Life happens! Sessions are recorded for members who can\'t attend live. We ask for 24-hour notice when possible and expect 80%+ attendance for the best experience.',
  },
  {
    question: 'Can I switch groups if it\'s not a fit?',
    answer: 'Absolutely. We offer a 30-day satisfaction guarantee. If your group isn\'t the right fit, we\'ll work to find you a better match or provide a full refund.',
  },
  {
    question: 'Who are the facilitators?',
    answer: 'Our facilitators are experienced operators, executives, and coaches with proven track records. Each has deep expertise in areas like scaling startups, leadership development, and strategic thinking.',
  },
]

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section id="faq" className="container-responsive py-[80px]">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-[80px] items-start">
        <div>
          <h2 className="text-display-lg text-[--color-dark]">Frequently asked questions</h2>
          <p className="mt-[24px] text-body-lg text-[--color-foreground]">
            Everything you need to know about joining a mastermind group.
          </p>
          <div className="mt-[40px] relative h-[400px] rounded-[--radius-md] overflow-hidden">
            <Image
              src="/assets/figma/faq-illustration.png"
              alt="FAQ illustration"
              fill
              className="object-cover"
            />
          </div>
        </div>
        <div className="space-y-[24px]">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border-b border-[--color-muted] pb-[24px]"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full text-left flex items-start justify-between gap-[24px] group"
              >
                <h3 className="text-heading-lg text-[--color-dark] group-hover:text-[--color-brown] transition-colors">
                  {faq.question}
                </h3>
                <svg
                  className={`w-6 h-6 flex-shrink-0 text-[--color-dark] transition-transform ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {openIndex === index && (
                <p className="mt-[18px] text-body-md text-[--color-foreground] pr-[48px]">
                  {faq.answer}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
