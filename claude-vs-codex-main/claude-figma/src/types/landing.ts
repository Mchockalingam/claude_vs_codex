export interface Testimonial {
  quote: string;
  author: string;
  role: string;
  rating: number;
}

export interface Facilitator {
  name: string;
  role: string;
  image: string;
  bio: string;
}

export interface PricingTier {
  name: string;
  description: string;
  price: string;
  features: string[];
  highlighted?: boolean;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface Benefit {
  title: string;
  description: string;
  icon: string;
}

export interface StatItem {
  label: string;
  value: string;
}