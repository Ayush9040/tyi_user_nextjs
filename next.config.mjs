/** @type {import('next').NextConfig} */
const nextConfig = {
  // Comment out 'output' for standard hosting (Vercel, Netlify)
  // output: 'standalone', // Only use for Docker/containerized deployments

  basePath: '/psychotherapy-counselling',
  assetPrefix: '/psychotherapy-counselling',
  trailingSlash: false,

  images: {
    // Uncomment the line below if images still don't load after deployment
    unoptimized: true, // Disables Next.js Image Optimization
    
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
    ],
  },
  // async rewrites() {
  //   return [
  //     {
  //       source: '/courses',
  //       destination: 'https://tyi-test.theyogainstitute.org/courses',
  //     },
  //   ];
  // },
};

export default nextConfig;
