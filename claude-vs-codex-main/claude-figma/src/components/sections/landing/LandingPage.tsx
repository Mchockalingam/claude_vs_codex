import React from 'react'
import { NavigationBar } from './NavigationBar'
import { Hero } from './Hero'
import { Numbers } from './Numbers'
import { About } from './About'
import { HowItWorks } from './HowItWorks'
import { WhoItIsFor } from './WhoItIsFor'
import { Testimonials } from './Testimonials'
import { Facilitators } from './Facilitators'
import { Pricing } from './Pricing'
import { FAQ } from './FAQ'
import { Footer } from './Footer'

export function LandingPage() {
  return (
    <div className="min-h-screen bg-[--color-background]">
      <NavigationBar />
      <main>
        <div className="pt-[45px]">
          <Hero />
        </div>
        <div className="pt-[40px]">
          <Numbers />
        </div>
        <div className="pt-[150px]">
          <About />
        </div>
        <div className="pt-[115px]">
          <HowItWorks />
        </div>
        <div className="pt-[150px]">
          <WhoItIsFor />
        </div>
        <div className="pt-[150px]">
          <Testimonials />
        </div>
        <div className="pt-[150px]">
          <Facilitators />
        </div>
        <div className="pt-[150px]">
          <Pricing />
        </div>
        <div className="pt-[150px]">
          <FAQ />
        </div>
        <div className="pt-[100px]">
          <Footer />
        </div>
      </main>
    </div>
  )
}