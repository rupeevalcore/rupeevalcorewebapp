import type { NextConfig } from "next";
import withBundleAnalyzer from "@next/bundle-analyzer";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  experimental: {
    optimizePackageImports: ["framer-motion"],
  },
  images: {
    formats: ['image/avif', 'image/webp'],
    qualities: [75, 85],
  },
  async redirects() {
    return [
      // Redirect outdated proposal/CV paths to current, public-safe content.
      // Remove remaining legacy public proposals and empty brochure stubs.
      { source: '/proposals/school-proposal.pdf', destination: '/downloads/overviews/finance-schools.pdf', permanent: false },
      { source: '/proposals/college-proposal.pdf', destination: '/downloads/overviews/finance-colleges.pdf', permanent: false },
      { source: '/proposals/corporate-proposal.pdf', destination: '/downloads/overviews/finance-corporate.pdf', permanent: false },
      { source: '/AI_for_Schools.pdf', destination: '/downloads/overviews/ai-schools.pdf', permanent: false },
      { source: '/AI_for_Colleges.pdf', destination: '/downloads/overviews/ai-colleges.pdf', permanent: false },
      { source: '/downloads/School_Financial_Literacy_Programme.pdf', destination: '/downloads/overviews/finance-schools.pdf', permanent: false },
      { source: '/downloads/finance-schools.pdf', destination: '/downloads/overviews/finance-schools.pdf', permanent: false },
      { source: '/downloads/College_Financial_Literacy_Programme.pdf', destination: '/downloads/overviews/finance-colleges.pdf', permanent: false },
      { source: '/downloads/finance-colleges.pdf', destination: '/downloads/overviews/finance-colleges.pdf', permanent: false },
      { source: '/downloads/Corporate_Financial_Wellness_Programme.pdf', destination: '/downloads/overviews/finance-corporate.pdf', permanent: false },
      { source: '/downloads/finance-corporate.pdf', destination: '/downloads/overviews/finance-corporate.pdf', permanent: false },
      { source: '/downloads/Individual_Financial_Literacy_Programme.pdf', destination: '/downloads/overviews/finance-individual.pdf', permanent: false },
      { source: '/downloads/finance-individual.pdf', destination: '/downloads/overviews/finance-individual.pdf', permanent: false },
      { source: '/downloads/AI_for_Schools.pdf', destination: '/downloads/overviews/ai-schools.pdf', permanent: false },
      { source: '/downloads/ai-schools.pdf', destination: '/downloads/overviews/ai-schools.pdf', permanent: false },
      { source: '/downloads/AI_for_Colleges.pdf', destination: '/downloads/overviews/ai-colleges.pdf', permanent: false },
      { source: '/downloads/ai-colleges.pdf', destination: '/downloads/overviews/ai-colleges.pdf', permanent: false },
      { source: '/downloads/AI_Orientation_Programme.pdf', destination: '/ai', permanent: false },
      { source: '/downloads/Company_Overview_Short.pdf', destination: '/about', permanent: false },
      { source: '/downloads/Founder_Profile.pdf', destination: '/about', permanent: false },
      // Permanent 301: apex domain → www (code-level safety net)
      // NOTE: also set this in Vercel dashboard → Domains → rupeevalcore.in → Redirect to www.rupeevalcore.in
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'rupeevalcore.in' }],
        destination: 'https://www.rupeevalcore.in/:path*',
        permanent: true,
      },
    ];
  },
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
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains; preload',
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=(), browsing-topics=()',
          },
          {
            key: 'Content-Security-Policy',
            value: "default-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'none'; form-action 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self' data:; connect-src 'self';",
          },
        ],
      },
      { source: '/api/:path*', headers: [{ key: 'Cache-Control', value: 'no-store, max-age=0' }] },
      { source: '/:path*', has: [{ type: 'host', value: '.*\\.vercel\\.app' }], headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] },
    ];
  },
  productionBrowserSourceMaps: false,
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production',
  },
};

const analyzer = withBundleAnalyzer({
  enabled: process.env.ANALYZE === 'true',
});

export default analyzer(nextConfig);
