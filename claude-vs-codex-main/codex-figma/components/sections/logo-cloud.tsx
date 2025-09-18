import { Container } from "@/components/ui/container";

const logos = ["Notion", "Zapier", "Linear", "Figma", "Slack", "Stripe"] as const;

export function LogoCloud() {
  return (
    <div className="py-10 md:py-14 border-t border-b border-[var(--color-border)] bg-[var(--color-card)]">
      <Container>
        <p className="text-center text-sm text-[var(--color-muted-contrast)] mb-6">Trusted by modern communities</p>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-x-8 gap-y-6 items-center">
          {logos.map((name) => (
            <div key={name} className="flex items-center justify-center">
              <span className="text-sm md:text-base font-medium text-[var(--color-muted-contrast)]">{name}</span>
            </div>
          ))}
        </div>
      </Container>
    </div>
  );
}

