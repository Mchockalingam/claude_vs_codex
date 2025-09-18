import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";

export function CTA() {
  return (
    <div className="py-14 md:py-20 bg-[var(--color-card)]">
      <Container>
        <div className="rounded-[var(--radius-xl)] border border-[var(--color-border)] p-8 md:p-12 text-center elev-shadow">
          <Heading size="lg" className="mb-2">Ready to run your mastermind?</Heading>
          <p className="text-[var(--color-muted-contrast)] mb-6">Launch your private community in minutes. No code needed.</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button className="sm:min-w-40">Start free trial</Button>
            <Button variant="secondary" className="sm:min-w-40">Talk to sales</Button>
          </div>
        </div>
      </Container>
    </div>
  );
}

