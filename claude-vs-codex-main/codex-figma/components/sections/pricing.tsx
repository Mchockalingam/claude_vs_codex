import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { Heading, Subheading } from "@/components/ui/heading";

type Tier = {
  id: string;
  name: string;
  price: string;
  description: string;
  features: string[];
  highlight?: boolean;
};

const TIERS: Tier[] = [
  {
    id: "starter",
    name: "Starter",
    price: "$0",
    description: "For new groups validating their format.",
    features: ["Up to 50 members", "Discussions", "Basic events", "Email support"],
  },
  {
    id: "pro",
    name: "Pro",
    price: "$29",
    description: "For growing masterminds that want structure.",
    features: ["Unlimited members", "Goals & check-ins", "Advanced events", "Analytics"],
    highlight: true,
  },
  {
    id: "scale",
    name: "Scale",
    price: "$79",
    description: "For programs and communities at scale.",
    features: ["Custom branding", "SAML SSO", "Success manager", "Priority support"],
  },
];

export function Pricing() {
  return (
    <Container>
      <div className="mx-auto max-w-2xl text-center mb-10 md:mb-14">
        <Heading size="xl" className="mb-3">Simple, transparent pricing</Heading>
        <Subheading>Start free. Upgrade when your community grows.</Subheading>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 items-stretch">
        {TIERS.map((t) => (
          <Card key={t.id} className={t.highlight ? "outline outline-2 outline-[var(--color-primary)]" : undefined}>
            <CardContent className="p-6 flex flex-col h-full">
              <div className="mb-1 text-sm font-medium text-[var(--color-muted-contrast)]">{t.name}</div>
              <div className="text-3xl font-semibold mb-1">{t.price}
                <span className="ml-1 align-baseline text-sm font-normal text-[var(--color-muted-contrast)]">/month</span>
              </div>
              <p className="text-sm text-[var(--color-muted-contrast)] mb-4">{t.description}</p>
              <ul className="mb-6 space-y-2 text-sm">
                {t.features.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-[var(--color-primary)]" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <Button className="mt-auto">Choose {t.name}</Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </Container>
  );
}

