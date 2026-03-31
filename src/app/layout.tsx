import { Urbanist, Merriweather, Poppins, Inter, Joti_One } from "next/font/google";
import localFont from "next/font/local";
import "./globals.scss";
import { ReactNode } from "react";

// Open Sans local font (using files in public/assets/font/Open_Sans/)
const openSansLocal = localFont({
  src: [
    {
      path: "../assets/font/Open_Sans/OpenSans-VariableFont_wdth,wght.ttf",
      style: "normal",
    },
    {
      path: "../assets/font/Open_Sans/OpenSans-Italic-VariableFont_wdth,wght.ttf",
      style: "italic",
    },
  ],
  variable: "--font-open-sans",
  display: "swap",
});

// Inter font - exact font from Figma design (CRITICAL - preload only this)
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"], // Weights used in Figma
  display: "swap",
  preload: true, // Only preload critical font
  adjustFontFallback: true,
});

const urbanist = Urbanist({
  variable: "--font-urbanist",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
  preload: false, // Load on demand
  adjustFontFallback: true,
});

// Merriweather italic - load on demand
const merriweather = Merriweather({
  variable: "--font-merriweather",
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
  display: "swap",
  preload: false, // Load on demand
  adjustFontFallback: true,
});

// Poppins weight 600 - load on demand
const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["600"],
  display: "swap",
  preload: false, // Load on demand
  adjustFontFallback: true,
});

// Joti One - decorative font (load on demand)
const jotiOne = Joti_One({
  variable: "--font-joti-one",
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
  preload: false, // Load on demand
  adjustFontFallback: true,
});

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#FF6347',
};

export const metadata = {
  title: "World's Oldest Yoga Institute - The Yoga Institute",
  description: "Founded in 1918 by Shri Yogendra Ji, The Yoga Institute is the world's first yoga center, transforming lives and training 100,000+ teachers worldwide. Explore our signature offerings, publications, and wellness programs.",
  keywords: "yoga, yoga institute, oldest yoga institute, yoga classes, yoga teacher training, wellness, meditation, pranayama, asana, yoga therapy, The Yoga Institute, Shri Yogendra Ji",
  authors: [{ name: "The Yoga Institute" }],
  creator: "The Yoga Institute",
  publisher: "The Yoga Institute",
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://theyogainstitute.org',
    siteName: "The Yoga Institute",
    title: "World's Oldest Yoga Institute - The Yoga Institute",
    description: "Founded in 1918 by Shri Yogendra Ji, The Yoga Institute is the world's first yoga center, transforming lives and training 100,000+ teachers worldwide.",
    images: [
      {
        url: '/assets/header/logo.svg',
        width: 1200,
        height: 630,
        alt: 'The Yoga Institute Logo',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: "World's Oldest Yoga Institute - The Yoga Institute",
    description: "Founded in 1918 by Shri Yogendra Ji, The Yoga Institute is the world's first yoga center, transforming lives and training 100,000+ teachers worldwide.",
    images: ['/assets/header/logo.svg'],
  },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon.ico',
    apple: '/favicon.ico',
  },
  manifest: '/site.webmanifest',
  category: 'wellness',
};

import { CartProvider } from "@/context/CartContext";
import { ToasterProvider } from "@/components/ToasterProvider";
import ReduxProvider from "@/Redux/ReduxProvider";
import AuthInitializer from "@/Redux/AuthInitializer";

interface RootLayoutProps {
  children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en">
      <head>
        {/* Favicon is automatically served from public/favicon.ico by Next.js */}

        {/* Resource hints trimmed to avoid render-blocking on mobile */}
        <link rel="dns-prefetch" href="//fonts.googleapis.com" />
        <link rel="dns-prefetch" href="//fonts.gstatic.com" />

        {/* Preconnect to critical third parties for sign-in and payments */}
        <link rel="preconnect" href="https://firebaseapp.com" />
        <link rel="preconnect" href="https://checkout.razorpay.com" />
        <link rel="preconnect" href="https://purecatamphetamine.github.io" />
        <link rel="preconnect" href="https://www.googleapis.com" />

        {/* Critical CSS inline to avoid render blocking */}
        <style dangerouslySetInnerHTML={{
          __html: `
            /* Critical above-the-fold styles */
            .blog-hero-section {
              width: 100%;
              min-height: 260px;
              position: relative;
              display: flex;
              align-items: center;
              justify-content: center;
              overflow: hidden;
            }
            .blog-hero-bg-image {
              position: absolute;
              top: 0;
              left: 0;
              width: 100%;
              height: 100%;
              object-fit: cover;
              z-index: 1;
            }
            .blog-hero-bg-desktop {
              display: block;
            }
            .blog-hero-bg-mobile {
              display: none;
            }
            .blog-hero-overlay {
              width: 100%;
              max-width: 100%;
              margin: 0 auto;
              text-align: center;
              color: #fff;
              padding: 120px 16px 90px 16px;
              position: relative;
              z-index: 2;
              border-radius: 0 0 16px 16px;
            }
            .blog-hero-title {
              font-size: 38px;
              font-weight: 600;
              margin: 0 0 16px 0;
              line-height: 1.2;
            }
            .blog-hero-desc {
              font-size: 18px;
              font-weight: 400;
              margin: 0;
            }
            @media (max-width: 768px) {
              .blog-hero-section {
                min-height: 160px;
              }
              .blog-hero-bg-desktop {
                display: none;
              }
              .blog-hero-bg-mobile {
                display: block;
              }
              .blog-hero-title {
                font-size: 28px;
                font-weight: 600;
              }
            }
          `
        }} />
        
        {/* Razorpay Payment Gateway Script */}
        {/* <script
          src="https://checkout.razorpay.com/v1/checkout.js"
          async
        /> */}
      </head>
      <body className={`${inter.variable} ${openSansLocal.variable} ${urbanist.variable} ${merriweather.variable} ${poppins.variable} ${jotiOne.variable} site`}>
        <ReduxProvider>
          <AuthInitializer />
          <CartProvider>
            {children}
            <ToasterProvider />
          </CartProvider>
        </ReduxProvider>
      </body>
    </html>
  );
}
