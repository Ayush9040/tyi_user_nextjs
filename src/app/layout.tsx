import { Geist, Geist_Mono, Open_Sans, Urbanist, Merriweather, Poppins, Inter } from "next/font/google";
import "./globals.scss";
import { ReactNode } from "react";
 
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});
 
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});
 
// Inter font - exact font from Figma design
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"], // Weights used in Figma
  display: "swap",
  preload: true,
});
 
// Open Sans font with multiple weights - optimized for performance
const openSans = Open_Sans({
  variable: "--font-open-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"], // All weights needed
  display: "swap",
  preload: true,
});

// Urbanist font with multiple weights - optimized for performance
const urbanist = Urbanist({
  variable: "--font-urbanist",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"], // All weights needed
  display: "swap",
  preload: true,
});
 
// Merriweather italic - optimized for performance
const merriweather = Merriweather({
  variable: "--font-merriweather",
  subsets: ["latin"],
  weight: ["400", "700"], // Reduced weights for faster loading
  style: ["normal", "italic"],
  display: "swap",
  preload: true,
});
 
// Poppins weight 600 - optimized for performance
const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["600"],
  display: "swap",
  preload: true,
});
 
export const metadata = {
  title: "The Yoga Institute - Yoga Resources and Insights",
  description: "Explore insightful articles, timeless practices, and wellness wisdom to elevate your daily life.",
  icons: {
    icon: '/favicon.ico',
  },
};
 
interface RootLayoutProps {
  children: ReactNode;
}
 
export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en">
      <head>
        <link rel="preload" as="image" href="https://ecom-static-site-prod.s3.ap-south-1.amazonaws.com/Home/tyi.png" />
        {/* LCP Images - Critical for performance */}
        <link rel="preload" as="image" href="/images/blog_desktop.svg" fetchPriority="high" />
        <link rel="preload" as="image" href="/images/blog_mobile.svg" fetchPriority="high" />
        <link rel="preload" as="image" href="/images/Arrow_Left.svg" />
        <link rel="preload" as="image" href="/images/Arrow_Right.svg" />
        <link rel="preload" as="image" href="/images/dropdown_blog.svg" />
       
        {/* DNS prefetch for external domains */}
        <link rel="dns-prefetch" href="//tyi-test.theyogainstitute.org" />
        <link rel="dns-prefetch" href="//cms-prod-be.theyogainstitute.org" />
        <link rel="dns-prefetch" href="//ecom-static-site-prod.s3.ap-south-1.amazonaws.com" />
       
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
      <body className={`${geistSans.variable} ${geistMono.variable} ${inter.variable} ${openSans.variable} ${urbanist.variable} ${merriweather.variable} ${poppins.variable}`}>
        {children}
      </body>
    </html>
  );
}