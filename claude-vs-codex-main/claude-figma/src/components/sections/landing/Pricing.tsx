import React from 'react'
import { Button } from '@/components/ui/Button'

const plans = [
  {
    name: 'Quarterly',
    price: '$1,500',
    period: '/quarter',
    features: [
      '12 weekly sessions',
      'Small group (6-8 members)',
      'Expert facilitation',
      'Private Slack channel',
      'Resource library access',
    ],
    popular: false,
  },
  {
    name: 'Annual',
    price: '$5,000',
    period: '/year',
    features: [
      '48 weekly sessions',
      'Small group (6-8 members)',
      'Expert facilitation',
      'Private Slack channel',
      'Resource library access',
      '2 bonus 1:1 coaching sessions',
      'Annual member retreat',
    ],
    popular: true,
    savings: 'Save $1,000',
  },
]

export function Pricing() {
  return (
    <section id="pricing" className="container-responsive py-[80px]">
      <div className="text-center">
        <h2 className="text-display-lg text-[--color-dark]">Simple pricing</h2>
        <p className="mt-[24px] text-body-lg text-[--color-foreground] max-w-[680px] mx-auto">
          Invest in your growth with transparent, value-driven pricing. Cancel anytime.
        </p>
      </div>
      <div className="mt-[60px] grid grid-cols-1 md:grid-cols-2 gap-[40px] max-w-[880px] mx-auto">
        {plans.map((plan) => (
          <div
            key={plan.name}
            className={`rounded-[--radius-md] p-[40px] ${
              plan.popular 
                ? 'bg-[--color-dark] text-white relative' 
                : 'bg-[--color-white] border-2 border-[--color-muted]'
            }`}
          >
            {plan.popular && (
              <div className="absolute -top-[20px] left-1/2 -translate-x-1/2 bg-[--color-accent] text-[--color-dark] px-[24px] py-[8px] rounded-[--radius-full] text-body-sm font-bold">
                Most popular
              </div>
            )}
            <div className="text-center">
              <h3 className={`text-heading-xl ${plan.popular ? 'text-white' : 'text-[--color-dark]'}`}>
                {plan.name}
              </h3>
              <div className="mt-[24px]">
                <span className={`text-display-lg ${plan.popular ? 'text-white' : 'text-[--color-dark]'}`}>
                  {plan.price}
                </span>
                <span className={`text-body-lg ${plan.popular ? 'text-white/80' : 'text-[--color-foreground]'}`}>
                  {plan.period}
                </span>
              </div>
              {plan.savings && (
                <p className="mt-[12px] text-body-sm text-[--color-accent] font-bold">{plan.savings}</p>
              )}
            </div>
            <ul className="mt-[40px] space-y-[18px]">
              {plan.features.map((feature) => (
                <li key={feature} className="flex items-start gap-[12px]">
                  <svg 
                    className={`w-5 h-5 mt-[2px] flex-shrink-0 ${
                      plan.popular ? 'text-[--color-accent]' : 'text-[--color-dark]'
                    }`} 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className={`text-body-sm ${plan.popular ? 'text-white' : 'text-[--color-foreground]'}`}>
                    {feature}
                  </span>
                </li>
              ))}
            </ul>
            <Button 
              className={`w-full mt-[40px] h-[60px] rounded-[--radius-full] text-body-md font-bold ${
                plan.popular 
                  ? 'bg-[--color-accent] text-[--color-dark] hover:bg-[--color-accent-alt]' 
                  : 'bg-[--color-dark] text-white hover:bg-[--color-black]'
              }`}
            >
              Get started
            </Button>
          </div>
        ))}
      </div>
    </section>
  )
}

