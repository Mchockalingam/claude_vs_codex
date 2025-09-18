import { Accordion, type AccordionItem } from "@/components/ui/accordion";
import { Container } from "@/components/ui/container";
import { Heading, Subheading } from "@/components/ui/heading";

const ITEMS: AccordionItem[] = [
  {
    id: "i1",
    question: "Can I use my own branding?",
    answer: "Yes. Upload your logo, set colors, and customize your domain on Pro and Scale plans.",
  },
  {
    id: "i2",
    question: "How does the trial work?",
    answer: "Start free with all Pro features for 14 days. No credit card needed.",
  },
  {
    id: "i3",
    question: "Do you offer discounts?",
    answer: "We offer annual plans at a 15% discount and nonprofit pricing on request.",
  },
];

export function FAQ() {
  return (
    <Container>
      <div className="mx-auto max-w-2xl text-center mb-10 md:mb-14">
        <Heading size="xl" className="mb-3">Frequently asked questions</Heading>
        <Subheading>Everything you need to know about getting started.</Subheading>
      </div>
      <div className="mx-auto max-w-3xl">
        <Accordion items={ITEMS} />
      </div>
    </Container>
  );
}

