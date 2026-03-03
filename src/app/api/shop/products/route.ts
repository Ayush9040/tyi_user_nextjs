import { NextResponse } from 'next/server';

type ProductCategory = 'Books' | 'T-Shirts' | 'Track Pants' | 'Bags' | 'Mat Bags' | 'Diaries' | 'Folder';

export type ShopProduct = {
  id: number;
  title: string;
  desc: string;
  price: number;
  image: string;
  featured?: boolean;
  bestSelling?: boolean;
  category: ProductCategory;
  type: 'book' | 'tshirt' | 'trackpants' | 'bag' | 'diary' | 'folder';
  stock: number;
  sizes?: string[];
  colors?: string[];
  group?: 'bestSellerBooks' | 'newReleases' | 'popularProducts' | 'instituteRecommended';
  special?: boolean;
};

// Seed data that mirrors the existing static implementation,
// but is now served via an API endpoint so the UI is fully API‑driven.
const products: ShopProduct[] = [
  // --- Best Seller Books (Image 1) ---
  {
    id: 1,
    title: 'Sattvik Kitchen - The Yoga Institute',
    desc: 'A beautifully curated guide to sattvic cooking—wholesome recipes rooted in yogic principles for a balanced, mindful lifestyle.',
    price: 50,
    image: '/shop/sattvik-kitchen.webp',
    featured: false,
    bestSelling: false,
    category: 'Books',
    type: 'book',
    stock: 120,
    group: 'bestSellerBooks',
  },
  {
    id: 2,
    title: 'Better Humans - The Yoga Institute',
    desc: 'A transformative read on building character, cultivating habits, and living with purpose—inspired by 103 years of yogic wisdom.',
    price: 50,
    image: '/shop/better-humans.webp',
    featured: false,
    bestSelling: false,
    category: 'Books',
    type: 'book',
    stock: 80,
    group: 'bestSellerBooks',
  },
  {
    id: 3,
    title: 'Lunch with a Vision - The Yoga Institute',
    desc: 'A serene rooftop space connecting practice with nature, light, and stillness.',
    price: 50,
    image: '/shop/yoga-cyclopedia-volume.webp',
    featured: false,
    bestSelling: false,
    category: 'Books',
    type: 'book',
    stock: 60,
    group: 'bestSellerBooks',
  },

  // --- New Releases (New Release in Image 1) ---
  {
    id: 4,
    title: 'Stylish, Functional, Affordable Tricota Bag',
    desc: 'A serene rooftop space connecting practice with nature, light, and stillness.',
    price: 50,
    image: '/shop/bag.webp',
    featured: false,
    bestSelling: false,
    category: 'Bags',
    type: 'bag',
    stock: 45,
    group: 'newReleases',
  },
  {
    id: 5,
    title: 'Stylish, Functional, Affordable Tricota Bag',
    desc: 'A serene rooftop space connecting practice with nature, light, and stillness.',
    price: 50,
    image: '/shop/red-girl.webp',
    featured: false,
    bestSelling: false,
    category: 'Track Pants',
    type: 'tshirt',
    stock: 150,
    group: 'newReleases',
  },
  {
    id: 6,
    title: 'Stylish, Functional, Affordable Tricota Bag',
    desc: 'A serene rooftop space connecting practice with nature, light, and stillness.',
    price: 50,
    image: '/shop/green-girl.webp',
    featured: false,
    bestSelling: false,
    category: 'Mat Bags',
    type: 'bag',
    stock: 70,
    group: 'newReleases',
  },

  // --- Popular Products (Image 1) ---
  {
    id: 7,
    title: 'Stylish, Functional, Affordable Tricota Bag',
    desc: 'A serene rooftop space connecting practice with nature, light, and stillness.',
    price: 50,
    image: '/shop/bag.webp',
    featured: false,
    bestSelling: false,
    category: 'Bags',
    type: 'bag',
    stock: 45,
    group: 'popularProducts',
  },
  {
    id: 8,
    title: 'Sattvik Kitchen - The Yoga Institute',
    desc: 'A beautifully curated guide to sattvic cooking—wholesome recipes rooted in yogic principles for a balanced, mindful lifestyle.',
    price: 50,
    image: '/shop/yoga-cyclopedia-volume.webp',
    featured: false,
    bestSelling: false,
    category: 'Books',
    type: 'book',
    stock: 120,
    group: 'popularProducts',
  },
  {
    id: 9,
    title: 'Stylish, Functional, Affordable Tricota Bag',
    desc: 'A serene rooftop space connecting practice with nature, light, and stillness.',
    price: 50,
    image: '/shop/red-girl.webp',
    featured: false,
    bestSelling: true,
    category: 'Bags',
    type: 'tshirt',
    stock: 150,
    group: 'popularProducts',
  },


  // --- Institute Recommended (Image 1) ---
  {
    id: 10,
    title: 'Sattvik Kitchen - The Yoga Institute',
    desc: 'A beautifully curated guide to sattvic cooking—wholesome recipes rooted in yogic principles for a balanced, mindful lifestyle.',
    price: 50,
    image: '/shop/sattvik-kitchen.webp',
    featured: false,
    bestSelling: false,
    category: 'Books',
    type: 'book',
    stock: 120,
    group: 'instituteRecommended',
  },
  {
    id: 11,
    title: 'Stylish, Functional, Affordable Tricota Bag',
    desc: 'A serene rooftop space connecting practice with nature, light, and stillness.',
    price: 50,
    image: '/shop/green-girl.webp',
    featured: false,
    bestSelling: false,
    category: 'Mat Bags',
    type: 'bag',
    stock: 45,
    group: 'instituteRecommended',
  },
  {
    id: 12,
    title: 'Stylish, Functional, Affordable Tricota Bag',
    desc: 'A serene rooftop space connecting practice with nature, light, and stillness.',
    price: 50,
    image: '/shop/tranquility.webp',
    featured: false,
    bestSelling: false,
    category: 'Bags',
    type: 'bag',
    stock: 45,
    group: 'instituteRecommended',
  },

  // --- T-Shirts Tab (Grid based on provided images) ---
  {
    id: 101,
    title: 'Stylish, Functional, Affordable Tricota Bag',
    desc: 'A serene rooftop space connecting practice with nature, light, and stillness.',
    price: 50,
    image: '/shop/red-girl.webp',
    category: 'T-Shirts',
    type: 'tshirt',
    stock: 100,
  },
  {
    id: 102,
    title: 'Stylish, Functional, Affordable Tricota Bag',
    desc: 'A serene rooftop space connecting practice with nature, light, and stillness.',
    price: 50,
    image: '/shop/tshirt/yellow-shirt.webp',
    category: 'T-Shirts',
    type: 'tshirt',
    stock: 100,
  },
  {
    id: 103,
    title: 'Sattvik Kitchen - The Yoga Institute',
    desc: 'A serene rooftop space connecting practice with nature, light, and stillness.',
    price: 50,
    image: '/shop/tshirt/darkgrey-shirt.webp',
    category: 'T-Shirts',
    type: 'tshirt',
    stock: 100,
  },
  {
    id: 104,
    title: 'Stylish, Functional, Affordable Tricota Bag',
    desc: 'A serene rooftop space connecting practice with nature, light, and stillness.',
    price: 50,
    image: '/shop/tshirt/green-shirt.webp',
    category: 'T-Shirts',
    type: 'tshirt',
    stock: 100,
  },
  {
    id: 105,
    title: 'Sattvik Kitchen - The Yoga Institute',
    desc: 'A serene rooftop space connecting practice with nature, light, and stillness.',
    price: 50,
    image: '/shop/tshirt/grey-shirt.webp',
    category: 'T-Shirts',
    type: 'tshirt',
    stock: 100,
  },
  {
    id: 106,
    title: 'Sattvik Kitchen - The Yoga Institute',
    desc: 'A serene rooftop space connecting practice with nature, light, and stillness.',
    price: 50,
    image: '/shop/tshirt/white-shirt.webp',
    category: 'T-Shirts',
    type: 'tshirt',
    stock: 100,
  },
  {
    id: 107,
    title: 'Stylish, Functional, Affordable Tricota Bag',
    desc: 'A serene rooftop space connecting practice with nature, light, and stillness.',
    price: 50,
    image: '/shop/tshirt/maroon-shirt.webp',
    category: 'T-Shirts',
    type: 'tshirt',
    stock: 100,
  },
  {
    id: 108,
    title: 'Sattvik Kitchen - The Yoga Institute',
    desc: 'A serene rooftop space connecting practice with nature, light, and stillness.',
    price: 50,
    image: '/shop/tshirt/red-shirt-full.webp', // cropped-looking one or similar
    category: 'T-Shirts',
    type: 'tshirt',
    stock: 100,
  },
  {
    id: 109,
    title: 'Sattvik Kitchen - The Yoga Institute',
    desc: 'A serene rooftop space connecting practice with nature, light, and stillness.',
    price: 50,
    image: '/shop/red-girl.webp', // standing one or similar
    category: 'T-Shirts',
    type: 'tshirt',
    stock: 100,
  },
  {
    id: 110,
    title: 'Sattvik Kitchen - The Yoga Institute',
    desc: 'A serene rooftop space connecting practice with nature, light, and stillness.',
    price: 50,
    image: '/shop/tshirt/grey-shirt.webp',
    category: 'T-Shirts',
    type: 'tshirt',
    stock: 100,
  },
  {
    id: 111,
    title: 'Stylish, Functional, Affordable Tricota Bag',
    desc: 'A serene rooftop space connecting practice with nature, light, and stillness.',
    price: 50,
    image: '/shop/tshirt/green-shirt.webp',
    category: 'T-Shirts',
    type: 'tshirt',
    stock: 100,
  },
  {
    id: 112,
    title: 'Stylish, Functional, Affordable Tricota Bag',
    desc: 'A serene rooftop space connecting practice with nature, light, and stillness.',
    price: 50,
    image: '/shop/red-girl.webp',
    category: 'T-Shirts',
    type: 'tshirt',
    stock: 100,
  },
];

export async function GET() {
  return NextResponse.json({ products });
}

