export const pricingPlans = [
  {
    id: 'basic',
    name: 'Basic',
    price: 999,
    period: 'month',
    description: 'Essential gym access for fitness enthusiasts starting their journey.',
    features: [
      'Gym Access',
      'Cardio Area',
      'Locker Facility',
    ],
    popular: false,
  },
  {
    id: 'pro',
    name: 'Pro',
    price: 1499,
    period: 'month',
    description: 'Our most popular plan with training support and wellness access.',
    features: [
      'Full Gym Access',
      'Personal Training Sessions',
      'Steam & Sauna',
      'Fitness Assessment',
    ],
    popular: true,
  },
  {
    id: 'elite',
    name: 'Elite',
    price: 2499,
    period: 'month',
    description: 'The complete premium experience with spa, nutrition, and unlimited access.',
    features: [
      'Unlimited Gym Access',
      'Personal Training',
      'Spa Sessions',
      'Nutrition Planning',
      'Premium Wellness Access',
    ],
    popular: false,
  },
];

export default pricingPlans;
