export interface SocialInitiative {
  id: string
  title: string
  image: string
  link: string
}

export const socialInitiatives: SocialInitiative[] = [
  {
    id: 'annam-brahma',
    title: 'Annam Brahma',
    image: '/assets/social-responsibility/annam-brahma-overlay.webp',
    link: '/social-responsibility/annam-brahma',
  },
  {
    id: 'yoga-routine',
    title: 'Yoga Routine',
    image: '/assets/social-responsibility/yoga-routine.webp',
    link: '/social-responsibility/yoga-routine',
  },
  {
    id: 'police',
    title: 'Police',
    image: '/assets/social-responsibility/police_webp.webp',
    link: '/social-responsibility/police',
  },
  {
    id: 'tree-plantation',
    title: 'Tree Plantation drive',
    image: '/assets/social-responsibility/tree.webp',
    link: '/social-responsibility/tree-plantation',
  },
  {
    id: 'truckasana',
    title: 'Truckasana',
    image: '/assets/social-responsibility/truckasana.webp',
    link: '/social-responsibility/truckasana',
  },
]

