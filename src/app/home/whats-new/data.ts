// What's New section cards organized by slides
// Desktop: max 3 cards per slide, Mobile: 1 card per slide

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

export interface WhatsNewSlide {
  id: number
  cards: WhatsNewCard[]
}

// Desktop slides structure: max 3 cards per slide
export const whatsNewSlidesDesktop: WhatsNewSlide[] = [
  {
    id: 1,
    cards: [
      {
        id: 1,
        title: 'Fellowship in Yoga Therapy',
        description:
          'The goal of this "Fellowship in Yoga Therapy" course is to provide value added qualifications in Yoga Therapy to yoga and clinical practitioners.',
        image: '/assets/whats-new/card-1-image.png',
        imageAlt: 'Fellowship in Yoga Therapy',
        ctaText: 'Explore in detail',
        ctaLink: '/courses/fellowship-yoga-therapy',
      },
      {
        id: 2,
        title: 'Alibaug Retreat',
        description:
          'The goal of this "Fellowship in Yoga Therapy" course is to provide value added qualifications in Yoga Therapy to yoga and clinical practitioners.',
        image: '/assets/whats-new/card-2-image.png',
        imageAlt: 'Alibaug Retreat',
        ctaText: 'Explore in detail',
        ctaLink: '/courses/alibaug-retreat',
        // cardBg: '#FFF4E6',
      },
      {
        id: 3,
        title: 'Nutri Diet Clinic',
        description:
          'The goal of this "Fellowship in Yoga Therapy" course is to provide value added qualifications in Yoga Therapy to yoga and clinical practitioners.',
        image: '/assets/whats-new/card-3-image.png',
        imageAlt: 'Nutri Diet Clinic',
        ctaText: 'Explore in detail',
        ctaLink: '/courses/nutri-diet-clinic',
      },
    ],
  },
  {
    id: 2,
    cards: [
      {
        id: 4,
        title: 'Yoga Wellness Program',
        description:
          'A comprehensive wellness program designed to harmonize your energies and bring balance and peace into your life through yoga practices.',
        image: '/assets/whats-new/card-1-image.png',
        imageAlt: 'Yoga Wellness Program',
        ctaText: 'Explore in detail',
        ctaLink: '/courses/yoga-wellness-program',
      },
      {
        id: 5,
        title: 'Advanced Pranayama Course',
        description:
          'Deepen your breathwork practice with advanced pranayama techniques that enhance physical, mental, and spiritual well-being.',
        image: '/assets/whats-new/card-3-image.png',
        imageAlt: 'Advanced Pranayama Course',
        ctaText: 'Explore in detail',
        ctaLink: '/courses/advanced-pranayama',
      },
    ],
  },
]

// Flattened array for mobile (1 card per slide/dot)
export const whatsNewCardsMobile: WhatsNewCard[] = whatsNewSlidesDesktop.flatMap(
  slide => slide.cards
)

