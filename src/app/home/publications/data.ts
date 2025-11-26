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
        "This collection of yoga Asanas, Pranayamas, and Kriyas will help the reader explore their physical and mental well-being / health. It offers guidelines and benefits for each asana, making it easy to practice on your own at home. It covers techniques that address each part of the body. It revisits the idea of yoga and presents it in an all-inclusive role where the person is considered in totality. It makes yoga easy and accessible for everyone irrespective of gender, body type, ability or age.",
      features: [
        "Detailed Instructions on Asana, Pranayama, Kriya",
        "Covers Traditional Practices",
        "Simple Asana Variations Included",
      ],
      image: "/assets/publications/yoga-for-all-book-1.svg",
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
        "This collection of Yoga Asanas, Pranayamas, and Kriyas supports complete physical and mental well-being. It provides clear instructions, benefits, and simple variations, making traditional yogic easy to practice at home for all - regardless of age, ability, or body type.",
      features: [
        "Clear step-by-step instructions",
        "Benefits for each practice",
        "Accessible for all levels",
      ],
      image: "/assets/publications/yoga-for-all-book-2.svg",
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
        "A comprehensive guide to yoga essentials covering fundamental asanas, pranayama techniques, and meditation practices. This book serves as a perfect companion for both beginners and advanced practitioners seeking to deepen their understanding of yoga.",
      features: [
        "Fundamental Asanas Guide",
        "Pranayama Techniques",
        "Meditation Practices",
      ],
      image: "/assets/publications/yoga-essentials-book.svg",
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
      image: "/assets/publications/yoga-total-health-magazine-1.svg",
      imageAlt: "Yoga and Total Health magazine cover",
      buyButtonText: "Subscribe Now",
      buyButtonLink: "#",
      exploreButtonText: "Explore in detail",
      exploreButtonLink: "#",
      purchaseInfo: "To subscribe to Yoga & Total Health Monthly Magazine click here",
    },
    {
      id: 2,
      title: "Yoga and Total Health",
      description:
        "Yoga and Total Health is a monthly journal on the yogic way of life, first published in 1933. Edited by Smt. Hansaji, it features inspirational writings by Shri Yogendraji, Dr. Jayadeva, and other authors, along with sattvic recipes, humour, news, and more.",
      features: [
        "Monthly publication",
        "Inspirational articles",
        "Sattvic recipes and humour",
      ],
      image: "/assets/publications/yoga-total-health-magazine-2.svg",
      imageAlt: "Yoga and Total Health magazine cover",
      buyButtonText: "Subscribe Now",
      buyButtonLink: "#",
      exploreButtonText: "Explore in detail",
      exploreButtonLink: "#",
      purchaseInfo: "Subscribe to Yoga & Total Health - click here.",
    },
    {
      id: 3,
      title: "Yoga and Total Health",
      description:
        "Discover the timeless wisdom of yoga through our monthly journal. Since 1933, Yoga and Total Health has been guiding readers on their journey to holistic well-being with expert insights, practical guidance, and inspiring stories from the yoga community.",
      features: [
        "Timeless wisdom and insights",
        "Practical guidance",
        "Community stories",
      ],
      image: "/assets/publications/yoga-total-health-magazine-3.svg",
      imageAlt: "Yoga and Total Health magazine cover",
      buyButtonText: "Subscribe Now",
      buyButtonLink: "#",
      exploreButtonText: "Explore in detail",
      exploreButtonLink: "#",
      purchaseInfo: "Subscribe to Yoga & Total Health Monthly Magazine - click here",
    },
  ],
};

