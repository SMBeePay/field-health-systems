import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Fix workspace root warning
  outputFileTracingRoot: __dirname,
  
  // TypeScript configuration
  typescript: {
    ignoreBuildErrors: true,
  },

  // ESLint — don't fail the build on lint warnings
  eslint: {
    ignoreDuringBuilds: true,
  },
  
  // Performance optimizations
  images: {
    formats: ['image/webp', 'image/avif'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
  },
  
  // SEO and crawling optimizations
  poweredByHeader: false,
  compress: true,
  
  // Security headers
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          {
            key: 'X-DNS-Prefetch-Control',
            value: 'on',
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=(), interest-cohort=()',
          },
        ],
      },
    ]
  },

  // Environment variables that should be available in the browser
  env: {
    NEXTAUTH_URL: process.env.NEXTAUTH_URL,
  },

  // Generate sitemap and robots.txt
  async rewrites() {
    return [
      {
        source: '/sitemap.xml',
        destination: '/api/sitemap',
      },
      {
        source: '/robots.txt',
        destination: '/api/robots',
      },
    ]
  },

  // Redirect old URLs
  async redirects() {
    return [
      {
        source: '/services/gmax-testing',
        destination: '/services/turf-testing',
        permanent: true,
      },
      { source: '/app/admin/users', destination: '/app/admin/organizations', permanent: false },
      { source: '/app/admin/settings', destination: '/app/admin', permanent: false },
      // Older sign-in and dashboard addresses, including links in sent emails
      { source: '/app/login', destination: '/app/auth/login', permanent: false },
      { source: '/app/forgot-password', destination: '/app/auth/forgot-password', permanent: false },
      { source: '/auth/:path*', destination: '/app/auth/:path*', permanent: false },
      { source: '/login', destination: '/app/auth/login', permanent: false },
      { source: '/dashboard', destination: '/app/dashboard', permanent: false },
      { source: '/fields/:path*', destination: '/app/fields/:path*', permanent: false },
      { source: '/admin/:path*', destination: '/app/admin/:path*', permanent: false },
      // Outdated copy of the homepage with old pricing
      {
        source: '/marketing',
        destination: '/',
        permanent: false,
      },
    ]
  },

  // Redirect trailing slashes for SEO
  trailingSlash: false,
};

export default nextConfig;
