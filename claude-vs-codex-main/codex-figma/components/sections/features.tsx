import { Card, CardContent } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { Heading, Subheading } from "@/components/ui/heading";

type Feature = {
  id: string;
  title: string;
  description: string;
};

const FEATURES: Feature[] = [
  {
    id: "events",
    title: "Events & Workshops",
    description: "Plan sessions, share agendas, and capture outcomes with ease.",
  },
  {
    id: "tasks",
    title: "Goals & Accountability",
    description: "Keep members aligned with shared goals and weekly check-ins.",
  },
  {
    id: "discussions",
    title: "Discussions",
    description: "Organized threads to keep conversations lively and searchable.",
  },
  {
    id: "analytics",
    title: "Analytics",
    description: "Track growth, engagement and spot churn risks early.",
  },
  {
    id: "onboarding",
    title: "Member Onboarding",
    description: "Automated intake forms and pathways for new members.",
  },
  {
    id: "monetize",
    title: "Monetization",
    description: "Subscriptions and tiers with Stripe built in.",
  },
];

export function Features() {
  return (
    <Container>
      <div className="mx-auto max-w-2xl text-center mb-10 md:mb-14">
        <Heading size="xl" className="mb-3">Everything your mastermind needs</Heading>
        <Subheading>Powerful modules that work together, so you can focus on the people.</Subheading>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
        {FEATURES.map((f) => (
          <Card key={f.id}>
            <CardContent className="p-5">
              <div className="h-9 w-9 rounded-md bg-[var(--color-brand-100)] text-[var(--color-primary)] grid place-items-center mb-3">•</div>
              <div className="text-base font-medium mb-1">{f.title}</div>
              <p className="text-sm text-[var(--color-muted-contrast)]">{f.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </Container>
  );
}

