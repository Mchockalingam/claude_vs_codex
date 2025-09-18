import { Avatar } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { Heading, Subheading } from "@/components/ui/heading";

type Testimonial = {
  id: string;
  quote: string;
  name: string;
  role: string;
};

const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    quote:
      "Alliatus helped our founders commit to weekly goals and doubled our engagement in two months.",
    name: "Alex Morgan",
    role: "Founder, Northstar Guild",
  },
  {
    id: "t2",
    quote:
      "We finally have one place where discussions, events, and outcomes actually connect.",
    name: "Casey Lee",
    role: "Community Lead, CraftLab",
  },
  {
    id: "t3",
    quote:
      "Our members love the structure. The analytics keep me proactive about churn.",
    name: "Jordan Smith",
    role: "Program Director, ElevateX",
  },
];

export function Testimonials() {
  return (
    <Container>
      <div className="mx-auto max-w-2xl text-center mb-10 md:mb-14">
        <Heading size="xl" className="mb-3">What leaders say</Heading>
        <Subheading>Communities of 20 to 2,000 run smoother with Alliatus.</Subheading>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
        {TESTIMONIALS.map((t) => (
          <Card key={t.id}>
            <CardContent className="p-5">
              <p className="text-sm md:text-base">“{t.quote}”</p>
              <div className="mt-4 flex items-center gap-3">
                <Avatar name={t.name} size="sm" />
                <div>
                  <div className="text-sm font-medium">{t.name}</div>
                  <div className="text-xs text-[var(--color-muted-contrast)]">{t.role}</div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </Container>
  );
}

