import { Geist, Geist_Mono, Open_Sans, Urbanist, Merriweather, Poppins, Inter, Joti_One } from "next/font/google";
import "./globals.scss";
import { ReactNode } from "react";
 
// Only load fonts that are actually used - reduce render blocking
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
  preload: false, // Don't preload unused fonts
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
  preload: false, // Don't preload unused fonts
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

// Open Sans font - load on demand (not preloaded)
const openSans = Open_Sans({
  variable: "--font-open-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
  preload: false, // Load on demand to reduce initial load
  adjustFontFallback: true,
});

// Urbanist font - load on demand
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
  // Favicon is automatically handled by Next.js from public/favicon.ico
  // No need to specify icons metadata to avoid conflicts
  manifest: '/site.webmanifest',
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 5,
  },
  themeColor: '#FF6347',
  category: 'wellness',
};
 
interface RootLayoutProps {
  children: ReactNode;
}
 
export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en">
      <head>
        {/* Favicon is automatically served from public/favicon.ico by Next.js */}
        
        {/* Resource hints - optimize network requests */}
        <link rel="dns-prefetch" href="//fonts.googleapis.com" />
        <link rel="dns-prefetch" href="//fonts.gstatic.com" />
        <link rel="dns-prefetch" href="//tyi-test.theyogainstitute.org" />
        <link rel="dns-prefetch" href="//cms-prod-be.theyogainstitute.org" />
        <link rel="dns-prefetch" href="//ecom-static-site-prod.s3.ap-south-1.amazonaws.com" />
        <link rel="preconnect" href="https://ecom-static-site-prod.s3.ap-south-1.amazonaws.com" crossOrigin="anonymous" />
        
        {/* Preload only critical above-the-fold resources */}
        <link rel="preload" as="image" href="https://ecom-static-site-prod.s3.ap-south-1.amazonaws.com/Home/tyi.png" fetchPriority="high" />
        
        {/* LCP Images - Only preload if they're above the fold on mobile */}
        <link rel="preload" as="image" href="/images/blog_mobile.svg" fetchPriority="high" media="(max-width: 768px)" />
        <link rel="preload" as="image" href="/images/blog_desktop.svg" fetchPriority="high" media="(min-width: 769px)" />
        
        {/* Defer non-critical images - load on demand */}
        <link rel="prefetch" as="image" href="/images/Arrow_Left.svg" />
        <link rel="prefetch" as="image" href="/images/Arrow_Right.svg" />
        <link rel="prefetch" as="image" href="/images/dropdown_blog.svg" />
       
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
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable} ${inter.variable} ${openSans.variable} ${urbanist.variable} ${merriweather.variable} ${poppins.variable} ${jotiOne.variable}`}>
        {children}
      </body>
    </html>
  );
}