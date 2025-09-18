import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Badge } from "@/components/ui/badge";
import { Heading, Subheading } from "@/components/ui/heading";

export function Hero() {
  return (
    <div className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-32 left-1/2 h-96 w-[70rem] -translate-x-1/2 rounded-full bg-[color-mix(in_oklab,var(--color-primary),white_85%)] blur-3xl opacity-60" />
      </div>

      <Container className="pt-16 md:pt-24 pb-14 md:pb-20">
        <div className="mx-auto max-w-3xl text-center">
          <Badge tone="brand" className="mb-4">New: Community templates</Badge>
          <Heading as="h1" size="display" className="mb-4">
            Build a thriving mastermind community
          </Heading>
          <Subheading>
            Alliatus gives you everything to launch, grow, and monetize your private network — events, discussions, tasks, and analytics in one place.
          </Subheading>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Button className="w-full sm:w-auto">Start free trial</Button>
            <Button variant="secondary" className="w-full sm:w-auto">Book a demo</Button>
          </div>
          <p className="mt-3 text-xs text-[var(--color-muted-contrast)]">No credit card required</p>
        </div>

        <div className="mt-12 md:mt-16">
          <div className="relative mx-auto max-w-5xl rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-[var(--color-card)] p-2 elev-shadow">
            <div className="aspect-[16/9] w-full rounded-[calc(var(--radius-xl)-0.5rem)] bg-[var(--color-muted)]" />
          </div>
        </div>
      </Container>
    </div>
  );
}

