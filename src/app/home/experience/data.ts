export interface ExperienceCard {
  id: number
  name: string
  title: string
  testimonial: string
  avatar: string // Single avatar per person
}

export const experienceCards: ExperienceCard[] = [
  {
    id: 1,
    name: 'Amitabh Bachchan',
    title: 'Actor & Philanthropist',
    testimonial:
      'The Yoga Institute has been a guiding light in preserving and promoting authentic yoga practices. Their century-long dedication to wellness and community service is truly remarkable.',
    avatar: '/assets/experience/avatar-1.svg',
  },
  {
    id: 2,
    name: 'Venkaiah Naidu',
    title: 'Former Vice President of India',
    testimonial:
      'Yoga is India\'s gift to the world, and The Yoga Institute has been instrumental in sharing this precious gift. Their holistic approach to wellness inspires millions.',
    avatar: '/assets/experience/avatar-2.svg',
  },
  {
    id: 3,
    name: 'Shri Narendra Modi',
    title: 'Honorable Prime Minister of India',
    testimonial:
      'We are aware that "Lifestyle diseases are increasing in India. Those who do yoga from childhood (in school or college) will build up strength and immunity." I wish The Yoga Institute and everyone connected with it, all the best in their efforts to spread the goodness of Yoga and also congratulate them for carrying on the good work for the benefit of the people silently for the past ten decades',
    avatar: '/assets/experience/avatar-3.svg',
  },
  {
    id: 4,
    name: 'Shri Ram Nath Kovind',
    title: 'Former President of India',
    testimonial:
      'Yoga is not just about physical exercise, it is a way of life. The Yoga Institute exemplifies this philosophy through their comprehensive approach to wellness and community service.',
    avatar: '/assets/experience/avatar-4.svg',
  },
  {
    id: 5,
    name: 'Dr. Deepak Chopra',
    title: 'Wellness Expert',
    testimonial:
      'The Yoga Institute has been a beacon of authentic yoga practice for over a century. Their commitment to preserving traditional wisdom while adapting to modern needs is truly inspiring.',
    avatar: '/assets/experience/avatar-1.svg',
  },
]
