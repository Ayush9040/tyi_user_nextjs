// Publications section data - Books and Magazine slides
// Each tab has 3 slides

export interface PublicationSlide {
  id: number
  title: string
  description: string
  features: string[]
  image: string
  imageAlt: string
  buyButtonText: string
  buyButtonLink: string
  exploreButtonText: string
  exploreButtonLink: string
  purchaseInfo?: string
}

export interface PublicationsData {
  books: PublicationSlide[]
  magazine: PublicationSlide[]
}

export const publicationsData: PublicationsData = {
  books: [
    {
      id: 1,
      title: "Yoga For All",
      description:
        "This collection of yoga Asanas, Pranayamas, and Kriyas will help the reader explore their physical and mental well-being / health. Provides clear guidance and benefits for each asana, making home practice easy. It covers techniques that address each part of the body. It revisits the idea of yoga and presents it in an all-inclusive role where the person is considered in totality. It makes yoga easy and accessible for everyone irrespective of gender, body type, ability or age. • Detailed Instructions on Asana, Pranayama, Kriya • Covers Traditional Practices • Simple Asana Variations Included",
      features: [
        "Detailed Instructions on Asana, Pranayama, Kriya",
        "Covers Traditional Practices",
        "Simple Asana Variations Included",
      ],
      image: "/assets/publications/blog_home_1.png",
      imageAlt: "Yoga For All book cover by Dr. Hansaji Yogendra",
      buyButtonText: "Buy Now",
      buyButtonLink: "#",
      exploreButtonText: "Explore in detail",
      exploreButtonLink: "#",
      purchaseInfo: "Purchase 'Yoga for All' - Available here.",
    },
    {
      id: 2,
      title: "Yoga For All",
      description:
        "This collection of yoga Asanas, Pranayamas, and Kriyas will help the reader explore their physical and mental well-being / health. Provides clear guidance and benefits for each asana, making home practice easy. It covers techniques that address each part of the body. It revisits the idea of yoga and presents it in an all-inclusive role where the person is considered in totality. It makes yoga easy and accessible for everyone irrespective of gender, body type, ability or age. • Detailed Instructions on Asana, Pranayama, Kriya • Covers Traditional Practices • Simple Asana Variations Included",
      features: [
        "Clear step-by-step instructions",
        "Benefits for each practice",
        "Accessible for all levels",
      ],
      image: "/assets/publications/blog_home_1.png",
      imageAlt: "Yoga For All book cover by Dr. Jayadeva Yogendra",
      buyButtonText: "Buy Now",
      buyButtonLink: "#",
      exploreButtonText: "Explore in detail",
      exploreButtonLink: "#",
      purchaseInfo: "Purchase 'Yoga For All' - Available here.",
    },
    {
      id: 3,
      title: "Yoga Essentials",
      description:
        "This collection of yoga Asanas, Pranayamas, and Kriyas will help the reader explore their physical and mental well-being / health. Provides clear guidance and benefits for each asana, making home practice easy. It covers techniques that address each part of the body. It revisits the idea of yoga and presents it in an all-inclusive role where the person is considered in totality. It makes yoga easy and accessible for everyone irrespective of gender, body type, ability or age. • Detailed Instructions on Asana, Pranayama, Kriya • Covers Traditional Practices • Simple Asana Variations Included",
      features: [
        "Fundamental Asanas Guide",
        "Pranayama Techniques",
        "Meditation Practices",
      ],
      image: "/assets/publications/blog_home_1.png",
      imageAlt: "Yoga Essentials book cover",
      buyButtonText: "Buy Now",
      buyButtonLink: "#",
      exploreButtonText: "Explore in detail",
      exploreButtonLink: "#",
      purchaseInfo: "Purchase 'Yoga Essentials' - Available here.",
    },
  ],
  magazine: [
    {
      id: 1,
      title: "Yoga and Total Health",
      description:
        "Yoga and Total Health is a monthly journal on the Yogic way of life; first issued in 1933. Edited and published by Smt. Hansaji, the magazine includes inspirational articles by the late Shri Yogendraji, the late Dr. Jayadeva, Smt. Hansaji, news, and other interesting articles by sadhakas, sattvic recipes, humour, and more.",
      features: [
        "Monthly journal on Yogic lifestyle",
        "Published since 1933",
        "Includes articles, recipes, and news",
      ],
      image: "/assets/publications/yth.webp",
      imageAlt: "Yoga and Total Health magazine cover",
      buyButtonText: "Subscribe Now",
      buyButtonLink: "#",
      exploreButtonText: "Explore in detail",
      exploreButtonLink: "#",
      purchaseInfo: "To subscribe to Yoga & Total Health Monthly Magazine click here",
    },

  ],
};

