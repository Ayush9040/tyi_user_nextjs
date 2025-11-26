// Temporary data for What's New section cards
// Based on Figma structure: Card 1, Card 4, Card 5 and more

export interface WhatsNewCard {
  id: number
  title: string
  description: string
  image: string
  imageAlt: string
  ctaText: string
  ctaLink: string
  cardBg?: string // Optional background color override
  borderColor?: string // Optional border color override
}

export const whatsNewCards: WhatsNewCard[] = [
  {
    id: 1,
    title: 'Fellowship in Yoga Therapy',
    description:
      'The goal of this "Fellowship in Yoga Therapy" course is to provide value added qualifications in Yoga Therapy to yoga and clinical practitioners.',
    image: '/assets/whats-new/card-1-image.png', // Extracted from Figma
    imageAlt: 'Fellowship in Yoga Therapy',
    ctaText: 'Explore in detail',
    ctaLink: '/courses/fellowship-yoga-therapy',
  },
  {
    id: 2,
    title: 'Alibaug Retreat',
    description:
      'The goal of this "Fellowship in Yoga Therapy" course is to provide value added qualifications in Yoga Therapy to yoga and clinical practitioners.',
    image: '/assets/whats-new/card-2-image.png', // Extracted from Figma
    imageAlt: 'Alibaug Retreat',
    ctaText: 'Explore in detail',
    ctaLink: '/courses/alibaug-retreat',
    cardBg: '#FFF4E6', // fill_P1FYZE - Different background for Card 4
  },
  {
    id: 3,
    title: 'Nutri Diet Clinic',
    description:
      'The goal of this "Fellowship in Yoga Therapy" course is to provide value added qualifications in Yoga Therapy to yoga and clinical practitioners.',
    image: '/assets/whats-new/card-3-image.png', // Extracted from Figma
    imageAlt: 'Nutri Diet Clinic',
    ctaText: 'Explore in detail',
    ctaLink: '/courses/nutri-diet-clinic',
  },
  {
    id: 4,
    title: 'Yoga Wellness Program',
    description:
      'A comprehensive wellness program designed to harmonize your energies and bring balance and peace into your life through yoga practices.',
    image: '/assets/whats-new/card-4-image.png',
    imageAlt: 'Yoga Wellness Program',
    ctaText: 'Explore in detail',
    ctaLink: '/courses/yoga-wellness-program',
  },
  {
    id: 5,
    title: 'Advanced Pranayama Course',
    description:
      'Deepen your breathwork practice with advanced pranayama techniques that enhance physical, mental, and spiritual well-being.',
    image: '/assets/whats-new/card-5-image.png',
    imageAlt: 'Advanced Pranayama Course',
    ctaText: 'Explore in detail',
    ctaLink: '/courses/advanced-pranayama',
  },
]

