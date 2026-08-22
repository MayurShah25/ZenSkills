import type { PricingTier } from './programs';

export interface DurationPlan {
  id: string;
  weeks: number;
  title: string;
  prices: Record<PricingTier, { price: number, originalPrice: number }>;
  features: string[];
  paymentLink: string;
}

export const durations: DurationPlan[] = [
  {
    id: '2-weeks',
    weeks: 2,
    title: '2 Weeks Internship',
    prices: {
      standard: { price: 89, originalPrice: 148 },
      premium: { price: 89, originalPrice: 148 }
    },
    features: ['Access to basic modules', 'Project support', 'Completion Certificate'],
    paymentLink: 'https://payments.cashfree.com/forms/2weeksintern'
  },
  {
    id: '4-weeks',
    weeks: 4,
    title: '4 Weeks Internship',
    prices: {
      standard: { price: 179, originalPrice: 298 },
      premium: { price: 179, originalPrice: 298 }
    },
    features: ['Access to core modules', '1 Minor Project', 'Completion Certificate', 'Doubt sessions'],
    paymentLink: 'https://payments.cashfree.com/forms/maincrafts-4weeks'
  },
  {
    id: '6-weeks',
    weeks: 6,
    title: '6 Weeks Internship',
    prices: {
      standard: { price: 199, originalPrice: 332 },
      premium: { price: 199, originalPrice: 332 }
    },
    features: ['Advanced modules', '1 Major Project', 'Completion Certificate', 'Live doubt sessions'],
    paymentLink: 'https://payments.cashfree.com/forms/maincrafts-6weeks'
  },
  {
    id: '8-weeks',
    weeks: 8,
    title: '8 Weeks Internship',
    prices: {
      standard: { price: 249, originalPrice: 415 },
      premium: { price: 249, originalPrice: 415 }
    },
    features: ['Full course access', '2 Projects', 'Letter of Recommendation', 'Placement Assistance'],
    paymentLink: 'https://payments.cashfree.com/forms/maincrafts-8weeks'
  },
  {
    id: '12-weeks',
    weeks: 12,
    title: '12 Weeks Internship',
    prices: {
      standard: { price: 299, originalPrice: 498 },
      premium: { price: 299, originalPrice: 498 }
    },
    features: ['Full course access', '3 Projects', 'Letter of Recommendation', 'Placement Assistance', 'Mock Interviews'],
    paymentLink: 'https://payments.cashfree.com/forms/maincrafts-12weeks'
  },
  {
    id: '16-weeks',
    weeks: 16,
    title: '16 Weeks Internship',
    prices: {
      standard: { price: 329, originalPrice: 548 },
      premium: { price: 329, originalPrice: 548 }
    },
    features: ['Extended access', 'Live Industry Projects', 'Letter of Recommendation', '100% Placement Assistance', 'Resume Building'],
    paymentLink: '#'
  },
  {
    id: '24-weeks',
    weeks: 24,
    title: '24 Weeks Internship',
    prices: {
      standard: { price: 529, originalPrice: 882 },
      premium: { price: 529, originalPrice: 882 }
    },
    features: ['6 Months comprehensive training', 'Live Industry Projects', 'Pre-Placement Offer (PPO) opportunity', 'Premium Support'],
    paymentLink: '#'
  },
  {
    id: '36-weeks',
    weeks: 36,
    title: '36 Weeks Internship',
    prices: {
      standard: { price: 729, originalPrice: 1215 },
      premium: { price: 729, originalPrice: 1215 }
    },
    features: ['9 Months Elite Program', 'Multiple Live Projects', 'Assured Placement', '1-on-1 Mentorship', 'Corporate Readiness'],
    paymentLink: '#'
  }
];
