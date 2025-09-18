import { MarketingShell } from "@/components/layout/marketing-shell";
import { Section } from "@/components/ui/section";
import { Hero } from "@/components/sections/hero";
import { LogoCloud } from "@/components/sections/logo-cloud";
import { Features } from "@/components/sections/features";
import { Testimonials } from "@/components/sections/testimonials";
import { Pricing } from "@/components/sections/pricing";
import { FAQ } from "@/components/sections/faq";
import { CTA } from "@/components/sections/cta";

export default function Home() {
  return (
    <MarketingShell>
      <Section tone="default">
        <Hero />
      </Section>
      <LogoCloud />
      <Section id="features" tone="default">
        <Features />
      </Section>
      <Section id="testimonials" tone="muted">
        <Testimonials />
      </Section>
      <Section id="pricing" tone="default">
        <Pricing />
      </Section>
      <Section id="faq" tone="muted">
        <FAQ />
      </Section>
      <CTA />
    </MarketingShell>
  );
}
