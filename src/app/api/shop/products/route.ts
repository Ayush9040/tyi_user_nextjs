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
    featured: true,
    bestSelling: false,
    category: 'Books',
    type: 'book',
    stock: 80,
    group: 'bestSellerBooks',
  },
  {
    id: 3,
    title: 'Yoga Cyclopedia Volume - The Yoga Institute',
    desc: 'An encyclopaedic reference covering all major asanas, pranayamas, and yogic practices—an essential companion for every practitioner.',
    price: 50,
    image: '/shop/yoga-cyclopedia-volume.webp',
    featured: false,
    bestSelling: false,
    category: 'Books',
    type: 'book',
    stock: 60,
    group: 'bestSellerBooks',
  },
  {
    id: 4,
    title: 'Stylish, Functional, Affordable Tricota Bag',
    desc: 'A versatile jute carry bag perfect for shopping, yoga class, or everyday errands—eco-friendly and durable.',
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
    title: 'The Yoga Institute Cotton T-Shirt',
    desc: 'Breathable, soft cotton tee with The Yoga Institute emblem—ideal for practice, leisure, or gifting.',
    price: 50,
    image: '/shop/red-girl.webp',
    featured: false,
    bestSelling: true,
    category: 'T-Shirts',
    type: 'tshirt',
    stock: 150,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Yellow', 'Green', 'Red', 'Blue', 'Purple'],
    group: 'newReleases',
  },
  {
    id: 6,
    title: 'Values of Life - The Yoga Institute',
    desc: 'Deepen your understanding with literature designed to support your spiritual journey.',
    price: 50,
    image: '/shop/values-of-life.webp',
    featured: false,
    bestSelling: false,
    category: 'Books',
    type: 'book',
    stock: 70,
    group: 'newReleases',
  },
  {
    id: 7,
    title: 'Canvas Mat Bag',
    desc: 'Durable canvas with adjustable strap.',
    price: 120,
    image: '/shop/bag.webp',
    featured: false,
    bestSelling: false,
    category: 'Mat Bags',
    type: 'bag',
    stock: 35,
    group: 'popularProducts',
  },
  {
    id: 8,
    title: 'Yoga Journal 2024',
    desc: 'Daily practice planner for yogis.',
    price: 80,
    image: '/shop/better-humans.webp',
    featured: false,
    bestSelling: false,
    category: 'Diaries',
    type: 'diary',
    stock: 90,
    group: 'popularProducts',
  },
  {
    id: 9,
    title: 'Certificate Folder',
    desc: 'Store your diploma and certificates.',
    price: 40,
    image: '/shop/sattvik-kitchen.webp',
    featured: false,
    bestSelling: false,
    category: 'Folder',
    type: 'folder',
    stock: 110,
    group: 'popularProducts',
  },
  {
    id: 10,
    title: 'Round-Neck Comfort Fit T-Shirt',
    desc: 'A soft, breathable t-shirt designed for all-day comfort.',
    price: 50,
    image: '/shop/tshirt/yellow-shirt.webp',
    featured: false,
    bestSelling: true,
    category: 'T-Shirts',
    type: 'tshirt',
    stock: 130,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Yellow', 'Green', 'Red', 'Blue', 'Purple'],
    group: 'instituteRecommended',
    special: true,
  },
  {
    id: 11,
    title: 'Classic Yoga T-Shirt',
    desc: 'Comfortable, everyday tee for studio and street.',
    price: 50,
    image: '/shop/green-girl.webp',
    featured: false,
    bestSelling: false,
    category: 'T-Shirts',
    type: 'tshirt',
    stock: 95,
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Green', 'Grey'],
    group: 'instituteRecommended',
  },
  {
    id: 12,
    title: 'Yoga Track Pants - Black',
    desc: 'Stretchable fabric for maximum comfort.',
    price: 250,
    image: '/shop/red-girl.webp',
    featured: false,
    bestSelling: false,
    category: 'Track Pants',
    type: 'trackpants',
    stock: 65,
  },
  {
    id: 13,
    title: 'Yoga Track Pants - Grey',
    desc: 'Grey mélange breathable fabric.',
    price: 250,
    image: '/shop/green-girl.webp',
    featured: false,
    bestSelling: false,
    category: 'Track Pants',
    type: 'trackpants',
    stock: 52,
  },
];

export async function GET() {
  return NextResponse.json({ products });
}

