/** @type {import('next').NextConfig} */
const nextConfig = {
  // Comment out 'output' for standard hosting (Vercel, Netlify)
  // output: 'standalone', // Only use for Docker/containerized deployments

  // basePath: '/',
  // assetPrefix: '/',
  // trailingSlash: false,

  // Enable compression
  compress: true,

   experimental: {
    browsersListForSwc: true,  // use browserslist for SWC
    legacyBrowsers: false,     // disable legacy browser support
  },

  // Optimize images for better performance
  images: {
    // Enable image optimization for better performance
    unoptimized: false, // Enable Next.js Image Optimization
    formats: ['image/avif', 'image/webp'], // Use modern formats
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 31536000, // Cache images for 60 seconds

    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'ecom-oss-bucket-prod.s3.ap-south-1.amazonaws.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'nispand.s3.ap-south-1.amazonaws.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'ecom-static-site-prod.s3.ap-south-1.amazonaws.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'tyi-test.theyogainstitute.org',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'cms-prod-be.theyogainstitute.org',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'theyogainstituteprod.s3.ap-south-1.amazonaws.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'oss-lms-prod.s3.ap-south-1.amazonaws.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'yogahychotherapy.s3.ap-south-1.amazonaws.com',
        port: '',
        pathname: '/**',
      },
    ],
  },

  // Optimize production builds
  swcMinify: true,

  // Note: optimizeCss requires 'critters' package - removed to avoid build errors
  // CSS optimization is handled by Next.js by default

  // Headers for caching and performance
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'X-Robots-Tag',
            value: 'noindex, nofollow, noarchive, nosnippet'
          },
          {
            key: 'X-DNS-Prefetch-Control',
            value: 'on'
          },
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN'
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff'
          },
          {
            key: 'Referrer-Policy',
            value: 'origin-when-cross-origin'
          }
        ],
      },
      {
        source: '/images/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      {
        source: '/assets/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      {
        source: '/_next/static/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      {
        source: '/_next/image/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
    ];
  },

  // async rewrites() {
  //   return [
  //     {
  //       source: '/courses',
  //       destination: 'https://tyi-test.theyogainstitute.org/courses',
  //     },
  //   ];
  // },

  transpilePackages: ['swiper', 'slick-carousel', 'react-slick', 'react-js-pagination'],
  typescript: {
    // !! WARN !!
    // Dangerously allow production builds to successfully complete even if
    // your project has type errors.
    // !! WARN !!
    ignoreBuildErrors: false,
  },
  eslint: {
    // Warning: This allows production builds to successfully complete even if
    // your project has ESLint errors.
    ignoreDuringBuilds: false,
  },
};

export default nextConfig;
